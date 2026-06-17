const main = async () => {
    const fetchData = async () => await fetch("https://app.tvtime.com/sidecar?o_b64=aHR0cHM6Ly9hcGkyLnRvemVsYWJzLmNvbS92Mi91c2VyLzEwODI2NzY5NQ&fields=shows.fields%28id%2Cname%2Cposter%2Cfilters%2Csorting%2Cwatched_episode_count%2Caired_episode_count%2Cstatus%2Cis_followed%2Cis_up_to_date%2Cis_archived%2Cis_for_later%2Cis_favorite%2Cfanart%29.offset%280%29.limit%2820%29", {
        "headers": {
            "accept": "*/*",
            "accept-language": "en-US",
            "app-version": "2025082201",
            "authorization": "Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJodHRwOi8vd3d3LnR2dGltZS5jb20iLCJleHAiOjE3ODY3ODE2NzYsImlhdCI6MTc4MTU5NzY3NiwiaWQiOiIxMDgyNjc2OTUiLCJpc3MiOiJodHRwOi8vd3d3LnR2dGltZS5jb20iLCJuYW1lIjoiIiwicm9sZXMiOltdLCJ0ZW5hbnQiOiJ0dnQiLCJ1c2VybmFtZSI6IjEwODI2NzY5NSJ9.VAvIZ9SOFnziBnX_EB5Sf3yOhtWYFAmc239108AkZu5wv6eIsK0jjJ8cQn95hyVB7z2VLdK5X4Z7TZgB2rdQLXgeOpTOFr5buDqqcmZF4vAIkhfeyKCbrqaBMXcFE56AHnETJCTZwF1gDsaE5VBL2Gl-K4PR2efjYWxFnMUxKUi04D3L2XJv7a4j4A_e7EkjGj0WG5R7PqtvXfbxmVWJuaiw7EK354qah0ygmUIwdTrm1gnO5etrK1rroldN9Mij-DKJATxgs8922HH0yAX1qhYT39Xe6YZCsa4DjYzgtMqTMMDWRH5NkBX644EC7sApGZ3afkUZLwwBNGAb6OeCDA",
            "client-version": "10.10.0",
            "content-type": "null",
            "country-code": "us",
            "locale": "en",
            "priority": "u=1, i",
            "sec-ch-ua": "\"Chromium\";v=\"148\", \"Google Chrome\";v=\"148\", \"Not/A)Brand\";v=\"99\"",
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": "\"Windows\"",
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-origin",
            "user-lang-setting": "en",
            "x-signature": "09e6032ba6ab68b4dfa7028cb333a46b86ccf4fb7ce130c3bc6f07fe01fecf18",
            "x-timestamp": "1781600820",
            "cookie": "g_state={\"i_l\":0,\"i_ll\":1781597673686,\"i_e\":{\"enable_itp_optimization\":24},\"i_et\":1781597407546}",
            "Referer": "https://app.tvtime.com/profile"
        },
        "body": null,
        "method": "GET"
    });
    const data = await fetchData();
    console.log(await data.json());
}

main();