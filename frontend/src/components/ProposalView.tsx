import { useSuiClientQuery } from "@mysten/dapp-kit";
import { useNetworkVariable } from "../config/networkConfig";
import { PaginatedObjectsResponse, SuiObjectData } from "@mysten/sui/client";
import ProposalItem from "./proposal/ProposalItem";
import useVoteNFTs from "../hooks/useVoteNFTs";
import { voteNFT } from "../types";




const ProposalView =() =>{
  const dashboardId = useNetworkVariable("dashboardId");
  const {data:voteNFTsResponse} = useVoteNFTs();
  const {data: dataResponse, refetch, isPending, error} = useSuiClientQuery(
    "getObject",
    {
      id: dashboardId,
      options:{
        showContent: true
      }
    }
  );


if (isPending) return <div className="text-center text-gray-500">Loading...</div>;
if (error) return <div className="text-red-500 text-center">Error; {error.message}</div>;
if (!dataResponse) return <div className="text-center text-gray-500">Object not found</div>;

const voteNFTs = extractVoteNFTs(voteNFTsResponse);



  return (
    <>
    <h1 className="text-4xl font-bold mb-4">New Proposals</h1>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4">
        
        {dataResponse.data ? 
        getDashboardFields(dataResponse.data)?.proposal_ids.map(id => 
        <ProposalItem
         key={id} 
         id={id} 
         hasVoted={checkIfVoted(id, voteNFTs)} 
         voteNft={voteNFTs.find((nft) => nft.proposalId === id)}
         onVoteTxSuccess={() => refetch()}
         />
         ) :
          null
          }
      </div>
    
    </>
    
  );
}



function getDashboardFields (data: SuiObjectData) {

  if (data.content?.dataType !== "moveObject") return null;

  return data.content.fields as {
    id: SuiID,
    proposal_ids: string[]
  }

}

function checkIfVoted(proposalId: string, voteNFTs: voteNFT[]) {
  return voteNFTs.some(nft => nft.proposalId === proposalId);
}


function extractVoteNFTs(nftResponse: PaginatedObjectsResponse | undefined) {
  if (!nftResponse || !nftResponse.data) return [];
  return nftResponse.data.map((obj) => getVoteNFT(obj.data));
  
}

type VoteNFTFields = {
  proposal_id: string;
  url: string;
  id: string;
};

function getVoteNFT(voteNFTObjects: SuiObjectData | undefined | null) {
  if (!voteNFTObjects || voteNFTObjects?.content?.dataType !== "moveObject") return {} as voteNFT;

  const { proposal_id: proposalId, url, id } = voteNFTObjects?.content?.fields as VoteNFTFields;
  return {
    id: id as unknown as SuiID,
    proposalId,
    url
  } as voteNFT;
}

export default ProposalView;
