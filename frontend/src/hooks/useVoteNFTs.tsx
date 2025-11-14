import { useCurrentAccount, useSuiClientQuery } from '@mysten/dapp-kit'

import { useNetworkVariable } from '../config/networkConfig';

const useVoteNFTs = () => {
    const account = useCurrentAccount();
    const packageId = useNetworkVariable("packageId");


 return   useSuiClientQuery(
        "getOwnedObjects",
         {
            owner: account?.address || "",
            options:{
                showContent: true,
            },
            filter: {
                StructType: `${packageId}::proposal::VoteProofNFT`
            }
         },
         {
            enabled: !!account?.address
         }
    );
}

export default useVoteNFTs