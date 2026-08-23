const axios=require('axios');

async function chat(messages){
	if(process.env.OPENROUTER_API_KEY){
		const response=await axios.post('https://openrouter.ai/api/v1/chat/completions',{
			model:process.env.OPENROUTER_MODEL||'openai/gpt-4o-mini',
			messages
		},{
			headers:{
				Authorization:`Bearer ${process.env.OPENROUTER_API_KEY}`,
				'Content-Type':'application/json',
				'HTTP-Referer':process.env.OPENROUTER_SITE_URL||'http://localhost:5174',
				'X-Title':'PaperMind AI'
			},
			timeout:60000
		});
		return {text:response.data.choices?.[0]?.message?.content||'OpenRouter returned an empty response.'};
	}

	if(process.env.OPENAI_API_KEY){
		const response=await axios.post('https://api.openai.com/v1/chat/completions',{
			model:'gpt-4o-mini',messages
		},{headers:{Authorization:`Bearer ${process.env.OPENAI_API_KEY}`},timeout:60000});
		return {text:response.data.choices?.[0]?.message?.content||''};
	}

	return {text:'AI provider is not configured. Add OPENROUTER_API_KEY to backend/.env.'};
}

module.exports={chat};
