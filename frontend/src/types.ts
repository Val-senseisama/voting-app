type ProposalStatus = {
    variant: "Active" | "Delisted"
}

export type Proposal = {
    id : SuiID,
    title: string,
    status: ProposalStatus,
    description: string,
    votedYesCount: number,
    votedNoCount: number,
    expiration: number,
    creator: string,
    voter_registry:string[]
}


export interface voteNFT {
    id: SuiID,
    proposalId: string,
    url: string,
}