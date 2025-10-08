
module voting_system::dashboard;


use sui::types;

const EDuplicateProposal: u64 = 0;
const EInvalidOtw: u64 = 1;

public struct AdminCap has key {
    id: UID,
}


public struct DashboardConfig {
value: u64
}

public struct DASHBOARD has drop {
    
}

public struct Potato {}


public struct Dashboard has key {
    id : UID,
    proposal_ids: vector<ID>
}

fun init(otw: DASHBOARD, ctx : &mut TxContext) {


    new( otw, ctx);

     transfer::transfer(
         AdminCap{
        id : object::new(ctx)
    },
        ctx.sender()
        );
}


public fun new(otw: DASHBOARD,  ctx: &mut TxContext) {
    assert!(types::is_one_time_witness(&otw), EInvalidOtw);
    let dashboard = Dashboard{
        id: object::new(ctx) ,
        proposal_ids: vector[] 
    };

   let config = DashboardConfig{
       value: 164
   };

   consume_conig(config);

    transfer::share_object(dashboard);
}


fun consume_conig(config: DashboardConfig) {
    let DashboardConfig { value: _ } = config;
    
}


public fun register_proposal(self: &mut Dashboard, _admin_cap: &AdminCap, proposal_id:ID) {
    assert!(!self.proposal_ids.contains(&proposal_id), EDuplicateProposal);
    self.proposal_ids.push_back(proposal_id)
}

public fun proposal_ids(self: &Dashboard): vector<ID>{
    self.proposal_ids
}
 

#[test_only]
public fun issue_admin_cap(ctx: &mut TxContext) {
    transfer::transfer(
        AdminCap{id :object::new(ctx)},
        ctx.sender()
        );
}


#[test]
public fun new_otw(_ctx: &mut TxContext) : DASHBOARD {
    DASHBOARD {}
}

#[test]
fun test_module_init() {
use sui::test_scenario;

    let creator = @0xCA;

    let mut scenario = test_scenario::begin(creator);
    {
        let otw = DASHBOARD{};
        init( otw, scenario.ctx());

    };

    scenario.next_tx(creator); 
    {

     let dashboard =   scenario.take_shared<Dashboard>();

     assert!(dashboard.proposal_ids.is_empty());

     test_scenario::return_shared(dashboard);
    };

    scenario.end();


    let expectedValue = 1;
    let functionResult = 1;

    assert!(functionResult == expectedValue);
}