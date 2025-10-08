import { useCurrentAccount } from "@mysten/dapp-kit"
import OwnedObjects from "../OwnedObjects";

export const Status = () => {
  const account = useCurrentAccount();

  return (
    <div className="my-2 p-4 rounded-lg bg-gray-100 dark:bg-gray-800">
        <h2 className="mb-2 text-xl font-bold">Wallet Status</h2>

        {account ? (
            <div className="flex flex-col space-y-1">
                <p className="text-gray-700 dark:text-gray-200">Wallet Connected</p>
                <p className="text-gray-700 dark:text-gray-200">Account: <span className="font-mono">{account.address}</span></p>
            </div>
        ) : (
            <p className="text-gray-700 dark:text-gray-200">No wallet connected.</p>
        )}

        <OwnedObjects />
    </div>
  )
}

export default Status
