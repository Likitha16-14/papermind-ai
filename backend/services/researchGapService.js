const {chat}=require('./aiService');
async function findGaps(paper){return chat([{role:'system',content:'Do not invent facts. Label direct statements, reasonable interpretations, and potential research directions.'},{role:'user',content:`Analyze this paper for what it solves, known limitations, missing elements, potential research gaps, future work, and basic/intermediate/advanced ideas:\n${JSON.stringify(paper)}`}]);}
module.exports={findGaps};
