# short_url
short url app based on express js and mongo db

Route = http://short_url.local/url
Type = Post
Body -> raw -> json
{
    "url": "http://www.github.com"
}
Response = {
    "id": "IU55fwtO"
}

Route = http://short_url.local/url/IU55fwtO
Type = Get
user will be redirected to http://www.github.com

Get Route = http://short_url.local/url/analytics/IU55fwtO
Type = Get
user will be get response with information of how many visits are done on given short id
Response = {
    "totalClicks": 4,
    "analytics": [
        {
            "timestamp": 1772438178516,
            "_id": "69a542a24e76096c87ab8e1f"
        },
        {
            "timestamp": 1772438184096,
            "_id": "69a542a84e76096c87ab8e21"
        },
        {
            "timestamp": 1772438249334,
            "_id": "69a542e95511bc18a2d4add3"
        },
        {
            "timestamp": 1772438660774,
            "_id": "69a54484034188bdf858c787"
        }
    ]
}