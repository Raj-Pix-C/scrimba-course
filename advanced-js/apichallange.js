
const getPosts = async (url, endp) => {
    try {
        const response = await fetch(url+endp, {method: 'GET'})
        if(!response.ok){
            throw new Error(response.status);
        }
        console.log(response);
        
        const data = await response.json()
        console.log(data);
        
        return data

    } catch (error) {
        throw new Error("Error in transmission...");
    }

}

getPosts("https://apis.scrimba.com/jsonplaceholder", "/posts")