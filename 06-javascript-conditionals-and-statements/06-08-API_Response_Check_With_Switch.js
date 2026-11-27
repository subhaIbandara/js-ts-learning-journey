
//Informational responses (100 – 199)
//Successful responses (200 – 299)
//Redirection messages (300 – 399)
//Client error responses (400 – 499)
//Server error responses (500 – 599)
const statusCode = 200;

switch(statusCode) {

    // 1xx - The server received the request and is continuing the process.
    case 100:
        console.log("Continue: Send the rest of the request body.")
        break;
    case 101:
        console.log("Switching Protocols: Changing protocols (such as to WebSocket) per the client's request.")
        break;
    case 102:
        console.log("Processing: Deprecated WebDAV code indicating the server is still working.")
        break;
    case 103:
        console.log("Early Hints: Preload resources while the server prepares the full response.")
        break;
    // 2xx - The client's request succeeded.
    case 200:
        console.log("OK: Standard success response with data.")
        break;
    case 201:
        console.log("Created: A new resource was created.")
        break;
    case 202:
        console.log("Accepted: Accepted for async processing, not finished yet.")
        break;
    case 203:
        console.log("Non-Authoritative Information: Returned modified data from another source.")
        break;
    case 204:
        console.log("No Content: Succeeded with no response body.")
        break;
    case 205:
        console.log("Reset Content: Succeeded; reset the document view.")
        break;
    case 206:
        console.log("Partial Content: Returning part of a resource (range request).")
        break;
    // 3xx - The client needs to take another step, such as following a new URL or using a cache.
    case 300:
        console.log("Multiple Choices: Multiple options exist for the resource.")
        break;
    case 301:
        console.log("Moved Permanently: Resource moved to a new URL permanently.")
        break;
    case 302:
        console.log("Found: Temporary redirect to another URL.")
        break;
    case 303:
        console.log("See Other: Redirect to another resource using GET.")
        break;
    case 304:
        console.log("Not Modified: Use the cached version because nothing changed.")
        break;
    case 307:
        console.log("Temporary Redirect: Temporary redirect keeping the original HTTP method.")
        break;
    case 308:
        console.log("Permanent Redirect: Permanent redirect keeping the original HTTP method.")
        break;
    // 4xx - The request has a problem on the client side.
    case 400:
        console.log("Bad Request: Malformed syntax or invalid request data.")
        break;
    case 401:
        console.log("Unauthorized: Missing or invalid authentication credentials.")
        break;
    case 402:
        console.log("Payment Required: Reserved for future payment/billing use.")
        break;
    case 403:
        console.log("Forbidden: Authenticated or understood, but access is denied.")
        break;
    case 404:
        console.log("Not Found: Requested resource does not exist.")
        break;
    case 405:
        console.log("Method Not Allowed: HTTP method is not allowed for this resource.")
        break;
    case 406:
        console.log("Not Acceptable: Cannot produce content matching client Accept headers.")
        break;
    case 407:
        console.log("Proxy Authentication Required: Authenticate with the proxy first.")
        break;
    case 408:
        console.log("Request Timeout: Server timed out waiting for the request.")
        break;
    case 409:
        console.log("Conflict: Request conflicts with current server state.")
        break;
    case 410:
        console.log("Gone: Resource was permanently removed with no forwarding URL.")
        break;
    case 411:
        console.log("Length Required: Missing required Content-Length header.")
        break;
    case 412:
        console.log("Precondition Failed: Request preconditions were not met.")
        break;
    case 413:
        console.log("Payload Too Large: Request body exceeds server limits.")
        break;
    case 414:
        console.log("URI Too Long: Request URL exceeds server limits.")
        break;
    case 415:
        console.log("Unsupported Media Type: Content type/format is not supported.")
        break;
    case 416:
        console.log("Range Not Satisfiable: Requested byte range cannot be fulfilled.")
        break;
    case 417:
        console.log("Expectation Failed: Expect header requirement could not be met.")
        break;
    case 418:
        console.log("I'm a Teapot: April Fools' joke RFC code (still appears in some frameworks). -- The server refuses the attempt to brew coffee with a teapot.")
        break;
    case 421:
        console.log("Misdirected Request: Sent to a server not able to produce a response for the scheme/authority. --- The request was directed at a server that is not able to produce a response. This can be sent by a server that is not configured to produce responses for the combination of scheme and authority that are included in the request URI.")
        break;
    case 422:
        console.log("Unprocessable Entity: Well-formed request with semantic/validation errors. --- The request was well-formed but was unable to be followed due to semantic errors.")
        break;
    case 423:
        console.log("Locked: Resource is locked (WebDAV).-- The resource that is being accessed is locked.")
        break;
    case 424:
        console.log("Failed Dependency: Failed because a prior dependent request failed.")
        break;
    case 425:
        console.log(" Too Early: Risk of replay attack on early data.--- Indicates that the server is unwilling to risk processing a request that might be replayed.")
        break;
    case 426:
        console.log("Upgrade Required: Client must switch to a different protocol.-- The server refuses to perform the request using the current protocol but might be willing to do so after the client upgrades to a different protocol. The server sends an Upgrade header in a 426 response to indicate the required protocol(s).")
        break;
    case 428:
        console.log(" Precondition Required: Request must be conditional. -- The origin server requires the request to be conditional. This response is intended to prevent the 'lost update' problem, where a client GETs a resource's state, modifies it and PUTs it back to the server, when meanwhile a third party has modified the state on the server, leading to a conflict.")
        break;
    case 429:
        console.log("Too Many Requests: Rate limit exceeded.")
        break;
    case 431:
        console.log("Request Header Fields Too Large: Headers exceed size limit.")
        break;
    case 451:
        console.log("Unavailable For Legal Reasons: Blocked for legal or regulatory reasons.-- The user agent requested a resource that cannot legally be provided, such as a web page censored by a government.")
        break;
    // 5xx - The server failed while handling a valid request.
    case 500:
        console.log("Internal Server Error: Generic unexpected server failure. -- The server has encountered a situation it does not know how to handle. This error is generic, indicating that the server cannot find a more appropriate 5XX status code to respond with.")
        break;
    case 501:
        console.log("Not Implemented: Server does not support the requested functionality. -- The request method is not supported by the server and cannot be handled. The only methods that servers are required to support (and therefore must not return this code) are GET and HEAD.")
        break;
    case 502:
        console.log("Bad Gateway: Gateway or proxy received an invalid upstream response.-- This error response means that the server, while working as a gateway to get a response needed to handle the request, got an invalid response.")
        break;
    case 503:
        console.log("Service Unavailable: Temporarily overloaded or down for maintenance. --The server is not ready to handle the request. Common causes are a server that is down for maintenance or that is overloaded. Note that together with this response, a user-friendly page explaining the problem should be sent. This response should be used for temporary conditions and the Retry-After HTTP header should, if possible, contain the estimated time before the recovery of the service. The webmaster must also take care about the caching-related headers that are sent along with this response, as these temporary condition responses should usually not be cached.")
        break;
    case 504:
        console.log("Gateway Timeout: Gateway or proxy timed out waiting for an upstream server.-- This error response is given when the server is acting as a gateway and cannot get a response in time.")
        break;
    case 505:
        console.log("HTTP Version Not Supported: HTTP protocol version is not supported. --The HTTP version used in the request is not supported by the server.")
        break;
    case 506:
        console.log("Variant Also Negotiates: Server configuration error in content negotiation. -- The server has an internal configuration error: during content negotiation, the chosen variant is configured to engage in content negotiation itself, which results in circular references when creating responses.");
        break;
    case 507:
        console.log("Insufficient Storage: Server cannot store the representation (WebDAV). -- The method could not be performed on the resource because the server is unable to store the representation needed to successfully complete the request.")
        break;
    case 508:
        console.log("Loop Detected: Infinite loop encountered while processing request.")
        break;
    case 510:
        console.log("Not Extended: Obsolete extension-negotiation status code. The client request declares an HTTP Extension (RFC 2774) that should be used to process the request, but the extension is not supported.")
        break;
    case 511:
        console.log("Network Authentication Required: Client must authenticate to gain network access.")
        break;
    default:
        console.log("Not an Identified Status Code")
}
