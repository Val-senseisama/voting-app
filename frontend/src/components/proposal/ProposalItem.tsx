import { useSuiClientQuery } from "@mysten/dapp-kit";
import { SuiObjectData } from "@mysten/sui/client";
import { Proposal, voteNFT } from "../../types";
import { VoteModal } from "./VoteModal";
import { useState } from "react";

type ProposalItemProps = {
id: string,
hasVoted?: boolean
voteNft?: voteNFT | undefined
onVoteTxSuccess: () => void
};

 const ProposalItem: React.FC<ProposalItemProps> =({id, hasVoted, voteNft, onVoteTxSuccess}) =>{
    const [isModalOpen, setIsModalOpen] = useState(false)

    const {data: dataResponse, error, isPending, refetch} = useSuiClientQuery("getObject", {
        id,
        options:{
            showContent:true
        }
    });


if (isPending) return <div className="text-center text-gray-500">Loading...</div>;
if (error) return <div className="text-red-500 text-center">Error; {error.message}</div>;
if (!dataResponse) return null;


const proposal = dataResponse.data ? parseProposal(dataResponse.data) : null;

if (!proposal) return null;

const isDelisted = proposal.status.variant === "Delisted";
const isExpired = isUnixTimeExpired(proposal.expiration) || isDelisted;

  return (
    <>
        <div
        onClick={() =>!isExpired && setIsModalOpen(true)}
        className={`${isExpired ? "cursor-not-allowed border-gray-600" : "hover:border-blue-500"} p-4 border rounded-lg shadow-sm bg-white dark:bg-gray-800  transition-colors`}>
          <div className="flex items-center justify-between">
      <h2 className="text-xl font-semibold mb-2">{proposal.title}</h2>
    {voteNft &&  <img src={voteNft?.url} alt="NFT" className="w-8 h-8 rounded-full" />}

          </div>
      <p className="text-gray-700 dark:text-gray-300">{proposal.description}</p>
      <div className="flex items-center justify-between mt-4">
        <div className="flex space-x-4">
            <div className="text-center text-green-600">
                <span className="mr-1">👍</span>
                {proposal.votedYesCount}
            </div>
      
            <div className="text-center text-red-600">
                <span className="mr-1">👎</span>
                {proposal.votedNoCount}
            </div>
        </div>
        <div className="text-gray-500">{isDelisted ? "Delisted" :formatUnixTime(proposal.expiration)}</div>
      </div>
    </div>

    <VoteModal 
    isOpen={isModalOpen}
    onClose={() =>setIsModalOpen(false)}
    proposal={proposal}
    onVote={() =>{
      refetch();
      setIsModalOpen(false);
      onVoteTxSuccess();
    }}
    hasVoted={hasVoted || false}
    />
    </>

  );
};

type ProposalFields = {
  title: string;
  description: string;
  status: { variant: "Active" | "Delisted" };
  voted_yes_count: number | string;
  voted_no_count: number | string;
  expiration: number | string;
  [key: string]: unknown;
};

function parseProposal(data: SuiObjectData): Proposal | null {
  if (data.content?.dataType !== "moveObject") return null;

  const { voted_yes_count, voted_no_count, expiration, title, description, id, creator, voter_registry, status} = data.content.fields as ProposalFields;


  return {
    id: (id && typeof id === "string") ? { id } : { id: data.objectId },
    creator: typeof creator === "string" ? creator : "",
    voter_registry: voter_registry as string[],
    status: status.variant === "Active" ? { variant: "Active" } : { variant: "Delisted" },
    title: title,
    description: description,
    votedYesCount: Number(voted_yes_count),
    votedNoCount: Number(voted_no_count),
    expiration: Number(expiration)
  };
}

function formatUnixTime (timestamp:number) {
    if (new Date(timestamp) < new Date()) {
        return "Expired"
    } 


    return new Date(timestamp).toLocaleString("en-us", {
        month:"short",
        day: "2-digit",
        year:"numeric",
        hour:"2-digit",
        minute:"2-digit",
        second:"2-digit"
    })
}

function isUnixTimeExpired (unixTimeSec: number) {
    return new Date(unixTimeSec) < new Date()
}



export default ProposalItem;