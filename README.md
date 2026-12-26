# Weather App

A static weather app built with HTML, CSS and JavaScript. It shows current conditions and a 7-day forecast for your location.

## APIs used
- [Open-Meteo](https://open-meteo.com/): weather data, no API key needed (free for non-commercial use)
- [BigDataCloud](https://www.bigdatacloud.com/): turns coordinates into a place name

## Live Demo

https://d22c7kw6fh68lm.cloudfront.net/

## Run locally
    ```bash
    python3 -m http.server 8000
    ```

Then open http://localhost:8000.

## Privacy
If you allow location access, your coordinates are sent to Open-Meteo and BigDataCloud. If you don't, the app shows Cape Town's weather.

## Architecture
Private S3 bucket served through CloudFront with Origin Access Control (OAC).

## What I learned
During this project, I learned that using Amazon S3 to host a website can become costly, especially when the bucket is publicly accessible and clients are constantly requesting content from it.

This got me interested in learning about Amazon CloudFront, AWS's Content Delivery Network (CDN).

CloudFront sits in front of my S3 bucket and handles requests when someone wants to access my website. I configured Origin Access Control (OAC) so the bucket isn't public. Visitors can only reach the files through my CloudFront distribution, using OAC.

But how does CloudFront actually deliver the content?

It works by caching copies of my website's content across multiple Edge Locations around the world. These are data centres located closer to users, which means when someone visits my website, CloudFront can deliver the content from a nearby location instead of having to fetch it from my S3 bucket every time.

This helps improve website loading speeds, reduces latency and can also help lower data transfer costs from S3.

I found this particularly interesting because I initially focused on getting my website hosted on S3, but then started learning about how to make it more efficient, secure and cost-effective.

When it was time to upload my project to S3, I also had to think about which files actually needed to be uploaded. For example, the `.git` folder, which holds the full history of the project and can contain old secrets, wasn't necessary. Neither was my `README` file, as neither of these was required for the website to work.

That's when I learned about the `--exclude` option in the AWS CLI. It allows me to leave out specific files or folders when uploading to S3, rather than uploading everything in my project directory.

It's a small detail, but it taught me that working with the AWS CLI isn't just about getting files uploaded. It's also about knowing what you're uploading and having more control over the process.

## Cost notes
I used CloudFront's $0 flat-rate Free plan, which has no surprise bills and has enough headroom for a small static site like this. I also set up a billing alarm of $5.
