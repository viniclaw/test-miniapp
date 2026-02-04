# Smart Contract Development Guidelines

## When to Create Smart Contracts

- You should determine if the smart contract is required for this specific miniapp, and only create it if it is
- If you are not sure - ask the user
- If no smart contract is required at all - delete the files `packages/hardhat/contracts/YourContract.sol` and its deployment script `packages/hardhat/deploy/00_deploy_your_contract.ts`

## Network Configuration

- Smart contract should be deployed using **Base network**
- Update `packages/nextjs/scaffold.config.ts` and `packages/hardhat/hardhat.config.ts` to reflect this
- If miniapp requires a smart contract - implement it and make a commented out network change in `packages/hardhat/hardhat.config.ts` and `scaffold.config.ts`

## Wallet Interactions

- Use **wagmi** for client wallet interactions
- Use **privy** for server-side wallet interactions required by x402 API access so that the API key is not publicly revealed

## Contract Requirements

- Smart contract should have a function to withdraw funds


## Submissions by user
- If user submits high scores or game results, make sure the scores are verified by server component of the miniapp. In order to do that you should create a private key which you should store in nextjs/.env and provide the public key to the smart contract on deployment so that it can check the signature. This is required to make sure users can not adjust the scores manually.

## Deployment Script

- Smart contract deployment script should use **Ownable** pattern
- **Ownership transfer should only happen if a new contract is deployed.** If a contract is already deployed (address exists in deployments), no ownership transfer is required
- When deploying a new contract, transfer ownership to the address set by `OWNER_PUBLIC_KEY` in the `packages/hardhat/.env.local` file
- This ownership transfer should happen with a **3 seconds delay** after contract deployment
- Also add this delay for any actions happening after contract deployment to make sure contract is on chain

## Testing

- To test the smart contract you can launch local chain with `yarn chain` command
- Smart contract will be deployed to base with an external command after this sesssion.

