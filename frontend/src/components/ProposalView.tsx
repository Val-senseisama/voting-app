import { useSuiClientQuery } from "@mysten/dapp-kit";
import { useNetworkVariable } from "../config/networkConfig";
import { SuiObjectData } from "@mysten/sui/client";
import ProposalItem from "./proposal/ProposalItem";




const ProposalView =() =>{
  const dashboardId = useNetworkVariable("dashboardId");

  const {data: dataResponse, isPending, error} = useSuiClientQuery(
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

  return (
    <>
    <h1 className="text-4xl font-bold mb-4">New Proposals</h1>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4">
        
        {dataResponse.data ? getDashboardFields(dataResponse.data)?.proposal_ids.map(id => <ProposalItem key={id} id={id}/>) : null}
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

export default ProposalView;
