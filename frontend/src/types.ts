export type Proposal = {
    id : SuiID,
    title: String,
    description: String,
    votedYesCount: number,
    votedNoCount: number,
    expiration: number,
    creator: string,
    voter_registry:string[]
}