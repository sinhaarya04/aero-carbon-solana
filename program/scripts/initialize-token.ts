import {
    Connection,
    Keypair,
    SystemProgram,
    Transaction,
    sendAndConfirmTransaction,
    PublicKey,
    clusterApiUrl
} from '@solana/web3.js';
import {
    ExtensionType,
    TOKEN_2022_PROGRAM_ID,
    createInitializeMintInstruction,
    createInitializeTransferHookInstruction,
    getMintLen,
} from '@solana/spl-token';

// --- CONFIGURATION ---
// Replace this with the generated address of your deployed Rust program
const TRANSFER_HOOK_PROGRAM_ID = new PublicKey("TpaPqaJSq1w51xpMY5xELUksFneZYGA2yjuvqVnNaxa"); 

async function main() {
    // 1. Connect to Devnet for Hackathon testing
    const connection = new Connection(clusterApiUrl('devnet'), 'confirmed');
    
    // In a real app, you'd load your wallet secret key. 
    // For this script, we'll generate a new payer wallet and request an airdrop.
    const payer = Keypair.generate();
    console.log(`Payer Address: ${payer.publicKey.toBase58()}`);
    
    const airdropSignature = await connection.requestAirdrop(payer.publicKey, 2e9); // 2 SOL
    await connection.confirmTransaction(airdropSignature);

    // Generate a fresh keypair for our new Eco-USDC token mint
    const mintKeypair = Keypair.generate();
    console.log(`New Eco-USDC Mint Address: ${mintKeypair.publicKey.toBase58()}`);

    // 2. Define Extensions and Calculate Storage Space
    const extensions = [ExtensionType.TransferHook];
    const mintLen = getMintLen(extensions);
    const lamports = await connection.getMinimumBalanceForRentExemption(mintLen);

    // 3. Build the Transaction Payload
    // CRITICAL: These MUST be in this exact sequential order
    const transaction = new Transaction().add(
        // Step A: Allocate space on the blockchain for the token
        SystemProgram.createAccount({
            fromPubkey: payer.publicKey,
            newAccountPubkey: mintKeypair.publicKey,
            space: mintLen,
            lamports: lamports,
            programId: TOKEN_2022_PROGRAM_ID,
        }),
        // Step B: Point the Token to your Rust smart contract
        createInitializeTransferHookInstruction(
            mintKeypair.publicKey,
            payer.publicKey, // The authority who can update the hook later
            TRANSFER_HOOK_PROGRAM_ID,
            TOKEN_2022_PROGRAM_ID
        ),
        // Step C: Officially initialize the Mint
        createInitializeMintInstruction(
            mintKeypair.publicKey,
            6, // Decimals (6 is standard for USDC)
            payer.publicKey, // Mint Authority
            null, // Freeze Authority
            TOKEN_2022_PROGRAM_ID
        )
    );

    // 4. Fire it off to the network
    console.log("Sending transaction to Solana Devnet...");
    const signature = await sendAndConfirmTransaction(
        connection,
        transaction,
        [payer, mintKeypair], // Both the payer and the new mint must sign
        { skipPreflight: false }
    );

    console.log(`Success! Transaction Signature: ${signature}`);
    console.log(`Your token is live and bound to the Aero Transfer Hook.`);
    console.log(`Mint Address: ${mintKeypair.publicKey.toBase58()}`);
    console.log(`View on Explorer: https://explorer.solana.com/address/${mintKeypair.publicKey.toBase58()}?cluster=devnet`);
}

main().catch((err) => {
    console.error("Error during token initialization:", err);
    process.exit(1);
});

