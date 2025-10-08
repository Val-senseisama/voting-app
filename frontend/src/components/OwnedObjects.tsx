import { useCurrentAccount, useSuiClientQuery } from "@mysten/dapp-kit";
import SuiObject from "./SuiObject";


const OwnedObjects = () => {
    const account = useCurrentAccount();

    const {data:response, isPending, error} = useSuiClientQuery(
        "getOwnedObjects",
        {
            owner: account?.address || "",
            options: {
                showType: true,
                showContent: true,
                showOwner: true,
            }
        },
        {
            enabled: !!account?.address,
        }
    );

    if (!account) {
        return <div className="my-4 p-4 rounded-lg text-gray-100 dark:text-gray-800">No wallet connected.</div>
    }

    if (error) {
        return <div className="my-4 p-4 rounded-lg text-gray-100 dark:text-gray-800">Error loading owned objects: {error.message}</div>
    }

    if (isPending || !response) {
        return <div className="my-4 p-4 rounded-lg text-gray-100 dark:text-gray-800">Loading owned objects...</div>
    }
  return (
    <div className="flex flex-col space-y-4 my-4">
        {response.data.length === 0 ? (
            <p className="text-gray-700 dark:text-gray-200">No owned objects found.</p>
        ) : (
            <>
            
          
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">Owned Objects</h2>
            {response.data.map((obj) => (
                <SuiObject key={obj.data?.objectId} obj={obj} />
            ))}
        </>
    )}

    </div>
  )
}

export default OwnedObjects