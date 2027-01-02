export async function postSomething(baseUrl, endp, dataToPost){
    try {
        const response = await fetch(baseUrl+endp, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dataToPost)
        })
        const data = await response.json()
        return data
    } catch (error) {
        throw new Error("Error posting")
        
    }

}