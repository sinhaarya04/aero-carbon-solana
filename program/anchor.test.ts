import * as web3 from "@solana/web3.js";
import * as anchor from "@coral-xyz/anchor";
import * as anchor from "@coral-xyz/anchor";
import {
  TOKEN_2022_PROGRAM_ID,
  createMint,
  createAccount,
  mintTo,
  transferChecked,
} from "@solana/spl-token";
import type { AeroHook } from "../target/types/aero_hook";

describe("Aero Carbon Protocol", () => {
  // Configure the client to use the local cluster
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.AeroHook as anchor.Program<AeroHook>;
  
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const wallet = provider.wallet as anchor.Wallet;

  // Pointing to your NEW REAL ID
  const programId = new anchor.web3.PublicKey(
    "TpaPqaJSq1w51xpMY5xELUksFneZYGA2yjuvqVnNaxa"
  );

  it("Executes a protocol-enforced Carbon Burn", async () => {
    console.log("🛠️  Step 1: Creating Aero Token...");
    const mint = await createMint(
      provider.connection,
      wallet.payer,
      wallet.publicKey, // mintAuthority
      null, // freezeAuthority
      9, // decimals
      undefined, // keypair
      { commitment: "confirmed" }, // confirmOptions
      TOKEN_2022_PROGRAM_ID // programId
    );

    const [extraAccountMetaList] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("extra-account-metas"), mint.toBuffer()],
      programId
    );

    console.log("📝 Registering Hook Metadata...");
    // This call fixes the "incorrect program id" simulation error
    await program.methods
      .initializeExtraAccountMetaList()
      .accounts({
        extraAccountMetaList: extraAccountMetaList,
        mint: mint,
        payer: wallet.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    const userA = await createAccount(
      provider.connection,
      wallet.payer,
      mint,
      wallet.publicKey,
      null,
      undefined,
      TOKEN_2022_PROGRAM_ID
    );
    const userB = await createAccount(
      provider.connection,
      wallet.payer,
      mint,
      anchor.web3.Keypair.generate().publicKey,
      null,
      undefined,
      TOKEN_2022_PROGRAM_ID
    );
    await mintTo(
      provider.connection,
      wallet.payer,
      mint,
      userA,
      wallet.payer,
      1000 * 10 ** 9,
      [],
      undefined,
      TOKEN_2022_PROGRAM_ID
    );

    console.log("🚀 Step 2: Transferring tokens... triggering hook...");
    const tx = await transferChecked(
      provider.connection,
      wallet.payer,
      userA,
      mint,
      userB,
      wallet.publicKey,
      400 * 10 ** 9,
      9,
      [],
      { commitment: "confirmed" },
      TOKEN_2022_PROGRAM_ID
    );

    console.log("✅ Success! On-chain burn signature:", tx);
  });
});
