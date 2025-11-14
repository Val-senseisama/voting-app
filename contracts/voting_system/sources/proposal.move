module voting_system::proposal;


use std::string::String;
use voting_system::dashboard::AdminCap;
use sui::table;
use sui::url::{Url, new_unsafe_from_bytes};
use sui::clock::{Clock};
use sui::event;


const EDuplicateVote: u64 = 0;
const EProposalNotActive: u64 = 1;
const EProposalExpired: u64 = 2;

public enum ProposalStatus has store, drop, copy {
    Active,
    Delisted,
}

public struct Proposal has key {
    id : UID,
    title: String,
    description: String,
    voted_yes_count: u64,
    voted_no_count: u64,
    status: ProposalStatus,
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

public struct VoteRegistered has drop, copy {
    proposal_id: ID,
    voter: address,
    vote_yes: bool,
}

// PUBLIC FUNCTIONS

public fun vote(self: &mut Proposal, vote_yes:bool, clock: &Clock, ctx: &mut TxContext){

    assert!(self.expiration > clock.timestamp_ms(), EProposalExpired);
    assert!(self.is_active(), EProposalNotActive);
    assert!(!self.voters.contains(ctx.sender()), EDuplicateVote);
    if(vote_yes){
        self.voted_yes_count = self.voted_yes_count + 1;
    } else {
        self.voted_no_count = self.voted_no_count + 1;
    };


    self.voters.add(ctx.sender(), vote_yes);
    issue_vote_proof(self, vote_yes, ctx);

    event::emit(VoteRegistered{
        proposal_id:self.id.to_inner(),
        voter: ctx.sender(),
        vote_yes
    })
}


// VIEW FUNCTIONS
public fun vote_proof_url(self: &VoteProofNFT): Url {
    self.url
}

public fun is_active(proposal: &Proposal): bool {
    let status = proposal.status();

    match (status){
        ProposalStatus::Active => true,
        _ => false
    }
}

public fun status(proposal: &Proposal): ProposalStatus {
    proposal.status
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
    status: ProposalStatus::Active,
    expiration,
    creator: ctx.sender(),
    voters: table::new(ctx),
 };
 let id = proposal.id.to_inner();
 transfer::share_object(proposal);

id
}

public fun remove(self: Proposal, _admin_cap: &AdminCap) {
    let Proposal { 
        id, 
        title:_ ,
        description: _,
        voted_yes_count: _,
        voted_no_count: _,
        status: _,
        expiration: _,
        creator: _,
        voters, 
        } = self;
    table::drop(voters);
    object::delete(id);
}

public fun change_status(self: &mut Proposal, _admin_cap: &AdminCap, status: ProposalStatus) {
    self.status = status;
}

public fun set_active_status(proposal: &mut Proposal, _admin_cap: &AdminCap) {
    proposal.change_status(_admin_cap, ProposalStatus::Active);
}

public fun set_delisted_status(proposal: &mut Proposal, _admin_cap: &AdminCap) {
    proposal.change_status(_admin_cap, ProposalStatus::Delisted);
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




