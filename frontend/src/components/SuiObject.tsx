import { SuiObjectResponse } from "@mysten/sui/client";
import React from "react";

type SuiObjectProps = {
    obj: SuiObjectResponse;
};

const SuiObject: React.FC<SuiObjectProps> = ({ obj }) => {
    const owner = obj.data?.owner;
    const objType = obj.data?.type;
    const isCoin = objType?.includes("0x2::coin::Coin");
    const balance = isCoin && (obj.data?.content as any)?.fields?.balance;
  return (
    <div key={obj.data?.objectId} className="p-2 border rounded-lg bg-gray-50 dark:bg-gray-800">
                    <p className="text-gray-700 dark:text-gray-200"> <strong>  ID: </strong> <span className="font-mono">{obj?.data?.objectId}</span></p>
                    <p className="text-gray-700 dark:text-gray-200"> <strong> Type: </strong> {objType}</p>
                    <p className="text-gray-700 dark:text-gray-200"> <strong> Owner: </strong> {typeof owner === "object" && owner !== null && "AddressOwner" in owner ? owner.AddressOwner : "Unknown"}</p>

                    {isCoin && (
                        <p className="text-gray-700 dark:text-gray-200"> <strong> Balance: </strong> {balance}</p>
                    )}
                </div>
  )
}

export default SuiObject