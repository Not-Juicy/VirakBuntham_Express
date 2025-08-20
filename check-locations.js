import ZAI from 'z-ai-web-dev-sdk';

async function checkVireakBunthamLocations() {
  try {
    const zai = await ZAI.create();

    const searchResult = await zai.functions.invoke("web_search", {
      query: "Vireak Buntham bus routes locations cities Cambodia",
      num: 10
    });

    console.log('Vireak Buntham Locations Search Results:');
    console.log('=====================================');
    
    searchResult.forEach((result, index) => {
      console.log(`\n${index + 1}. ${result.name}`);
      console.log(`   URL: ${result.url}`);
      console.log(`   Snippet: ${result.snippet}`);
    });

  } catch (error) {
    console.error('An error occurred:', error.message);
  }
}

checkVireakBunthamLocations();