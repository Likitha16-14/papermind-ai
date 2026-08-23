const {chat}=require('./aiService');
async function generateSummary(paper){return chat([{role:'system',content:'Use only supplied paper metadata. If abstract is absent, say summary is based on available metadata.'},{role:'user',content:`Give Problem Addressed, Objective, Methodology, Dataset, Algorithms / Models, Results, Advantages, Limitations, Conclusion for:\n${JSON.stringify(paper)}`}]);}
module.exports={generateSummary};
