import { useSuiClientQuery } from "@mysten/dapp-kit";
import { SuiObjectData } from "@mysten/sui/client";
import { Proposal } from "../../types";
import { VoteModal } from "./VoteModal";
import { useState } from "react";

type ProposalItemProps = {
id: string
};

 const ProposalItem: React.FC<ProposalItemProps> =({id}) =>{
    const [isModalOpen, setIsModalOpen] = useState(false)

    const {data: dataResponse, error, isPending} = useSuiClientQuery("getObject", {
        id,
        options:{
            showContent:true
        }
    })


if (isPending) return <div className="text-center text-gray-500">Loading...</div>;
if (error) return <div className="text-red-500 text-center">Error; {error.message}</div>;
if (!dataResponse) return <div className="text-center text-gray-500">Object not found</div>;


const proposal = dataResponse.data ? parseProposal(dataResponse.data) : null;

if (!proposal) return <div className="text-center text-gray-500">Object not found</div>;

  return (
    <>
        <div
        onClick={() =>setIsModalOpen(true)}
        className="p-4 border rounded-lg shadow-sm bg-white dark:bg-gray-800 hover:border-blue-500 transition-colors">
      <h2 className="text-xl font-semibold mb-2">{proposal.title}</h2>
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
        <div className="text-gray-500">{formatUnixTime(proposal.expiration)}</div>
      </div>
    </div>

    <VoteModal 
    hasVoted={false}
    isOpen={isModalOpen}
    onClose={() =>setIsModalOpen(false)}
    proposal={proposal}
    onVote={() =>{}}

    />
    </>

  );
};

function parseProposal(data:SuiObjectData): Proposal|null {

  if (data.content?.dataType !== "moveObject") return null;

  const {voted_yes_count, voted_no_count, expiration, ...rest} = data.content.fields as any;

  return {
    ...rest,
    votedYesCount: Number(voted_yes_count),
    votedNoCount: Number(voted_no_count),
    expiration: Number(expiration)
  }
}

function formatUnixTime (timestamp:number) {
    if (new Date(timestamp * 1000) < new Date()) {
        return "Expired"
    }


    return new Date(timestamp * 1000).toLocaleString("en-us", {
        month:"short",
        day: "2-digit",
        year:"numeric",
        hour:"2-digit",
        minute:"2-digit",
        second:"2-digit"
    })
}

// function isUnixTimeExpired (unixTimeSec: number) {
//     return new Date(unixTimeSec * 1000) < new Date()
// }



export default ProposalItem;