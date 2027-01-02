import { postSomething } from "./postPractice.js"


const getPosts = async (url, endp) => {
    try {
        const response = await fetch(url+endp, {method: 'GET'})
        if(!response.ok){
            throw new Error(response.status)
        }

        if(!response.ok){
            throw new Error(response.status);
        }
        const data = await response.json()
        
        return data

    } catch (error) {
        throw new Error("Error in transmission...");
    }

}


const dataToPost = {
    title: "This is me",
    body: "practicing",
    userId: 1
}

let ACK = await postSomething("https://apis.scrimba.com/jsonplaceholder", "/posts", dataToPost)

console.log(ACK)

console.log(await getPosts("https://apis.scrimba.com/jsonplaceholder", "/posts/1"))
