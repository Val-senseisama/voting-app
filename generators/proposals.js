

const generatePTBCommand = ({ packageId, adminCapId, dashboardId, numProposals }) => {
  let command = "sui client ptb";
  for (let i = 1; i <= numProposals; i++) {
    // Generate timestamp: current date + 1 year + incremental seconds
    const currentDate = new Date();
    const oneYearFromNow = new Date(currentDate.setFullYear(currentDate.getFullYear() + 1));
    const timestamp = oneYearFromNow.getTime() + i * 1000; // Add 1 second per proposal
    const timestampId = Math.floor(Math.random() * 100000 * i);
    const title = `Proposal ${timestampId}`;
    const description = `Proposal description ${timestampId}`;
    // Add proposal creation command
    command += ` \\
  --move-call ${packageId}::proposal::create \\
  @${adminCapId} \\
  '"${title}"' '"${description}"' ${timestamp} \\
  --assign proposal_id`;
    // Add dashboard registration command
    command += ` \\
  --move-call ${packageId}::dashboard::register_proposal \\
  @${dashboardId} \\
  @${adminCapId} proposal_id`;
  }
  return command;
};
// Inputs local rn
const inputs = {
  packageId: "0x0744e2eb272bb1da8fc5630a875f4c349c8c8020188428578a7f9ae0f01cb9a3",
  adminCapId: "0x178f3601ab263ac6a320fa2787961d18ab47d032d1569b502646d7e18d7677f1",
  dashboardId: "0x5e39355a1c608f5061bc87dabe54c8a1d3cd8ba6277aad89be8a411af0b0074e",
  numProposals: 9, // Specify the number of proposals to generate
};
// Generate the command
const ptbCommand = generatePTBCommand(inputs);
console.log(ptbCommand);