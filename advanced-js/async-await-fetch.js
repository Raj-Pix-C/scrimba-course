const async_await_fetch = async () => {
    const response = await fetch("https://apis.scrimba.com/bored/api/activity")
    const data = await response.json()

    console.log(data)
}

async_await_fetch()