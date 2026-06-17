const USER_ID = '18450175';
const LIMIT = 500;

const HEADERS = {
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
};

const fetchPage = async (offset) => {
    const o_b64 = Buffer.from(`https://api2.tozelabs.com/v2/user/${USER_ID}`).toString('base64').replace(/=+$/, '');
    const fields = encodeURIComponent(
        `shows.fields(id,name,poster,filters,sorting,watched_episode_count,aired_episode_count,status,is_followed,is_up_to_date,is_archived,is_for_later,is_favorite,fanart).offset(${offset}).limit(${LIMIT})`
    );
    const url = `https://app.tvtime.com/sidecar?o_b64=${o_b64}&fields=${fields}`;
    const res = await fetch(url, { headers: HEADERS, body: null, method: "GET" });
    return res.json();
};

const main = async () => {
    const allMovies = [];
    let offset = 0;

    while (true) {
        const data = await fetchPage(offset);
        const page = data.shows ?? [];

        allMovies.push(...page);
        console.log(`Fetched offset ${offset}: ${page.length} movies (total so far: ${allMovies.length})`);

        if (page.length < LIMIT) break;
        offset += LIMIT;
    }

    console.log(JSON.stringify(allMovies, null, 2));
    console.log(`\nDone. Total movies: ${allMovies.length}`);
};

main();
