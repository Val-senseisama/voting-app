module voting_system::proposal;


use std::string::String;
use voting_system::dashboard::AdminCap;
use sui::table;
use sui::url::{Url, new_unsafe_from_bytes};


const EDuplicateVote: u64 = 0;

public struct Proposal has key {
    id : UID,
    title: String,
    description: String,
    voted_yes_count: u64,
    voted_no_count: u64,
    expiration: u64,
    creator: address,
    voters:table::Table<address, bool>
}

public struct VoteProofNFT has key {
    id: UID,
    proposal_id: ID,
    name: String,
    description: String,
    url: Url
}

// PUBLIC FUNCTIONS

public fun  vote(self: &mut Proposal, vote_yes:bool, ctx: &mut TxContext){
    assert!(!self.voters.contains(ctx.sender()), EDuplicateVote);
    if(vote_yes){
        self.voted_yes_count = self.voted_yes_count + 1;
    } else {
        self.voted_no_count = self.voted_no_count + 1;
    };


    self.voters.add(ctx.sender(), vote_yes);
    issue_vote_proof(self, vote_yes, ctx);
}


// VIEW FUNCTIONS
public fun vote_proof_url(self: &VoteProofNFT): Url {
    self.url
}


public fun title(proposal: &Proposal): String {
    proposal.title
}

public fun description(proposal: &Proposal): String {
    proposal.description
}

public fun voted_yes_count(proposal: &Proposal): u64 {
    proposal.voted_yes_count
}

public fun voted_no_count(proposal: &Proposal): u64 {
    proposal.voted_no_count
}

public fun expiration(proposal: &Proposal): u64 {
    proposal.expiration
}

public fun creator(proposal: &Proposal): address {
    proposal.creator
}

public fun voters(proposal: &Proposal): &table::Table<address, bool> {
    &proposal.voters
}


// ADMIN FUNCTIONS
public fun create (
_admin_cap: &AdminCap,
title: String,
description: String,
expiration: u64,
ctx: &mut TxContext
): ID {
 let proposal = Proposal{
    id: object::new(ctx),
    title,
    description,
    voted_yes_count: 0,
    voted_no_count: 0,
    expiration,
    creator: ctx.sender(),
    voters: table::new(ctx),
 };
 let id = proposal.id.to_inner();
 transfer::share_object(proposal);

id
}

fun issue_vote_proof(proposal: &Proposal, vote_yes: bool, ctx: &mut TxContext) {
 let mut name = b"NFT ".to_string();
 name.append(proposal.title);

 let mut description = b"Vote proof for proposal ".to_string();
 let proposal_address = object::id_address(proposal).to_string();
 description.append(proposal_address);

 let vote_yes_image = new_unsafe_from_bytes(b"https://img.freepik.com/free-vector/hand-drawn-nft-style-ape-illustration_23-2149611030.jpg");
 let vote_no_image = new_unsafe_from_bytes(b"https://img.freepik.com/premium-photo/nft-nonfungible-tokens-concept-nft-word-abstract-technology-surface-3d-rendering_960117-747.jpg");

 let url = if(vote_yes) { vote_yes_image } else { vote_no_image };

 let proof = VoteProofNFT {
    id: object::new(ctx),
    proposal_id: proposal.id.to_inner(),
    name,
    description,
    url
 };

 transfer::transfer(proof,ctx.sender() );
}