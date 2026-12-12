import{d as V,o as m,c as J,f as g,g as P,u as H,C as L,E as I,F as x,B as U,t as q,G as A,n as k,l as D,b as F,j as z,r as _,e as T}from"./vendor-vue-DR4t93YK.js";import{b1 as W,b2 as G,b3 as f,b4 as N,b5 as R,b6 as w,b7 as j,b8 as C,ai as Q,b9 as K,j as X,L as Y,_ as Z}from"./index-O08Zo__7.js";import"./vendor-tauri-CehyIKsZ.js";import"./vendor-yaml-D8WGKqPE.js";function ee(n,c){const{method:r,url:s,headers:e,body:u}=W(n,c),a=JSON.stringify(e,null,2),o=G(u),t=Object.entries(e),i=JSON.stringify(e,null,2),p=o,$=JSON.stringify(e,null,4),y=u?JSON.stringify(u):"None",h=t.map(([S,b])=>`        .addHeader(${JSON.stringify(S)}, ${JSON.stringify(b)})`).join(`
`),l=t.map(([S,b])=>`request.Headers.TryAddWithoutValidation(${JSON.stringify(S)}, ${JSON.stringify(b)});`).join(`
`),d=`[${t.map(([S,b])=>`${f(S)} => ${f(b)}`).join(", ")}]`;return{method:r,url:s,headers:e,body:u,headersJson:a,bodyJson:o,headerLines:t,jsHeaders:i,jsBody:p,pythonHeaders:$,pythonBody:y,javaHeaders:h,csharpHeaders:l,phpHeaders:d}}function te(n,c){const{method:r,url:s,body:e,headerLines:u,javaHeaders:a}=c;switch(n){case"java-asynchttp":return`import org.asynchttpclient.*;

AsyncHttpClient client = Dsl.asyncHttpClient();
RequestBuilder builder = Dsl.request(${JSON.stringify(r)}, ${JSON.stringify(s)});
${u.map(([o,t])=>`builder.addHeader(${JSON.stringify(o)}, ${JSON.stringify(t)});`).join(`
`)}
${e?`builder.setBody(${JSON.stringify(e)});
`:""}client.executeRequest(builder).toCompletableFuture()
    .thenAccept(response -> System.out.println(response.getResponseBody()))
    .join();
client.close();`;case"java-nethttp":return`import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

HttpRequest.Builder builder = HttpRequest.newBuilder()
    .uri(URI.create(${JSON.stringify(s)}))
    .method(${JSON.stringify(r)}, ${e?`HttpRequest.BodyPublishers.ofString(${JSON.stringify(e)})`:"HttpRequest.BodyPublishers.noBody()"});
${u.map(([o,t])=>`builder.header(${JSON.stringify(o)}, ${JSON.stringify(t)});`).join(`
`)}
HttpResponse<String> response = HttpClient.newHttpClient()
    .send(builder.build(), HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());`;case"java-okhttp":return`import okhttp3.*;

OkHttpClient client = new OkHttpClient();
RequestBody body = ${e?`RequestBody.create(${JSON.stringify(e)}, MediaType.parse("application/json"))`:"null"};
Request request = new Request.Builder()
    .url(${JSON.stringify(s)})
${a?`${a}
`:""}    .method(${JSON.stringify(r)}, body)
    .build();
try (Response response = client.newCall(request).execute()) {
    System.out.println(response.body() != null ? response.body().string() : "");
}`;case"java-unirest":return`import kong.unirest.Unirest;

var response = Unirest.request(${JSON.stringify(r)}, ${JSON.stringify(s)})
${u.map(([o,t])=>`    .header(${JSON.stringify(o)}, ${JSON.stringify(t)})`).join(`
`)}${e?`
    .body(${JSON.stringify(e)})`:""}
    .asString();
System.out.println(response.getBody());`;case"kotlin":return`import okhttp3.MediaType.Companion.toMediaType
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import okhttp3.OkHttpClient

val client = OkHttpClient()
val body = ${e?`${JSON.stringify(e)}.toRequestBody("application/json".toMediaType())`:"null"}
val request = Request.Builder()
    .url(${JSON.stringify(s)})
${u.map(([o,t])=>`    .addHeader(${JSON.stringify(o)}, ${JSON.stringify(t)})`).join(`
`)}
    .method(${JSON.stringify(r)}, body)
    .build()
client.newCall(request).execute().use { response -> println(response.body?.string()) }`}}function re(n,c){const{method:r,url:s,body:e,headerLines:u,csharpHeaders:a}=c;switch(n){case"httpie":return[`http ${r} ${N(s)}`,...u.map(([o,t])=>`${N(`${o}:${t}`)}`),...e?[`--raw ${N(e)}`]:[]].join(` \\
  `);case"wget":return[`wget --method=${r}`,...u.map(([o,t])=>`--header=${N(`${o}: ${t}`)}`),...e?[`--body-data=${N(e)}`]:[],"--output-document=-",N(s)].join(` \\
  `);case"c":return`#include <curl/curl.h>

int main(void) {
  CURL *curl = curl_easy_init();
  if (!curl) return 1;
  struct curl_slist *headers = NULL;
${u.map(([o,t])=>`  headers = curl_slist_append(headers, ${JSON.stringify(`${o}: ${t}`)});`).join(`
`)}
  curl_easy_setopt(curl, CURLOPT_URL, ${JSON.stringify(s)});
  curl_easy_setopt(curl, CURLOPT_CUSTOMREQUEST, ${JSON.stringify(r)});
  curl_easy_setopt(curl, CURLOPT_HTTPHEADER, headers);
${e?`  curl_easy_setopt(curl, CURLOPT_POSTFIELDS, ${JSON.stringify(e)});
`:""}  CURLcode result = curl_easy_perform(curl);
  curl_slist_free_all(headers);
  curl_easy_cleanup(curl);
  return result == CURLE_OK ? 0 : 1;
}`;case"csharp":return`using System.Net.Http;
using System.Text;

using var client = new HttpClient();
using var request = new HttpRequestMessage(new HttpMethod(${JSON.stringify(r)}), ${JSON.stringify(s)});
${a}
${e?`request.Content = new StringContent(${JSON.stringify(e)}, Encoding.UTF8, "application/json");
`:""}using var response = await client.SendAsync(request);
Console.WriteLine(await response.Content.ReadAsStringAsync());`;case"go":return`package main

import (
  "fmt"
  "io"
  "net/http"
${e?`  "strings"
`:""}
)

func main() {
  req, err := http.NewRequest(${JSON.stringify(r)}, ${JSON.stringify(s)}, ${e?`strings.NewReader(${JSON.stringify(e)})`:"nil"})
  if err != nil { panic(err) }
${u.map(([o,t])=>`  req.Header.Set(${JSON.stringify(o)}, ${JSON.stringify(t)})`).join(`
`)}
  resp, err := http.DefaultClient.Do(req)
  if err != nil { panic(err) }
  defer resp.Body.Close()
  result, err := io.ReadAll(resp.Body)
  if err != nil { panic(err) }
  fmt.Println(string(result))
}`;case"http":return`${r} ${s} HTTP/1.1
Host: ${(()=>{try{return new URL(s).host}catch{return"example.com"}})()}
${u.map(([o,t])=>`${o}: ${t}`).join(`
`)}${e?`
Content-Length: ${new TextEncoder().encode(e).length}`:""}

${e||""}`;case"objective-c":return`#import <Foundation/Foundation.h>

NSMutableURLRequest *request = [NSMutableURLRequest requestWithURL:[NSURL URLWithString:@${JSON.stringify(s)}]];
request.HTTPMethod = @${JSON.stringify(r)};
${u.map(([o,t])=>`[request setValue:@${JSON.stringify(t)} forHTTPHeaderField:@${JSON.stringify(o)}];`).join(`
`)}
${e?`request.HTTPBody = [@${JSON.stringify(e)} dataUsingEncoding:NSUTF8StringEncoding];
`:""}NSURLSessionDataTask *task = [[NSURLSession sharedSession]
    dataTaskWithRequest:request
    completionHandler:^(NSData *data, NSURLResponse *response, NSError *error) {
        if (error) { NSLog(@"%@", error); return; }
        NSLog(@"%@", [[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding]);
    }];
[task resume];`;case"powershell-webrequest":case"powershell-restmethod":return`$headers = @{
${u.map(([o,t])=>`  ${o} = ${JSON.stringify(t)}`).join(`
`)}
}
$params = @{
  Uri = ${JSON.stringify(s)}
  Method = ${JSON.stringify(r)}
  Headers = $headers${e?`
  Body = ${JSON.stringify(e)}
  ContentType = "application/json"`:""}
}
${n==="powershell-webrequest"?"Invoke-WebRequest":"Invoke-RestMethod"} @params`;case"rust":return`use reqwest::header::{HeaderMap, HeaderName, HeaderValue};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = reqwest::Client::new();
    let mut headers = HeaderMap::new();
${u.map(([o,t])=>`    headers.insert(HeaderName::from_bytes(${JSON.stringify(o.toLowerCase())}.as_bytes())?, HeaderValue::from_str(${JSON.stringify(t)})?);`).join(`
`)}
    let response = client
        .request(reqwest::Method::${r}, ${JSON.stringify(s)})
        .headers(headers)${e?`
        .body(${JSON.stringify(e)})`:""}
        .send()
        .await?;
    println!("{}", response.text().await?);
    Ok(())
}`;case"swift":return`import Foundation

var request = URLRequest(url: URL(string: ${JSON.stringify(s)})!)
request.httpMethod = ${JSON.stringify(r)}
${u.map(([o,t])=>`request.setValue(${JSON.stringify(t)}, forHTTPHeaderField: ${JSON.stringify(o)})`).join(`
`)}
${e?`request.httpBody = ${JSON.stringify(e)}.data(using: .utf8)
`:""}let task = URLSession.shared.dataTask(with: request) { data, response, error in
    if let error = error { print(error); return }
    if let data = data { print(String(data: data, encoding: .utf8) ?? "") }
}
task.resume()`}}function se(n,c){const{method:r,url:s,body:e,headersJson:u,headerLines:a,pythonHeaders:o,pythonBody:t,phpHeaders:i}=c;switch(n){case"clojure":return`(require '[clj-http.client :as http])

(def response
  (http/request
   {:method :${r.toLowerCase()}
    :url ${JSON.stringify(s)}
    :headers ${u}${e?`
    :body ${JSON.stringify(e)}`:""}}))
(println (:status response) (:body response))`;case"crystal":return`require "http/client"

uri = URI.parse(${JSON.stringify(s)})
headers = HTTP::Headers{
${a.map(([p,$])=>`  ${JSON.stringify(p)} => ${JSON.stringify($)},`).join(`
`)}
}
response = HTTP::Client.exec(${JSON.stringify(r)}, uri, headers: headers${e?`, body: ${JSON.stringify(e)}`:""})
puts response.status_code
puts response.body`;case"ocaml":return`open Lwt.Infix
open Cohttp
open Cohttp_lwt_unix

let headers = Header.of_list [
${a.map(([p,$])=>`  (${JSON.stringify(p)}, ${JSON.stringify($)});`).join(`
`)}
]
let body = ${e?`Cohttp_lwt.Body.of_string ${JSON.stringify(e)}`:"Cohttp_lwt.Body.empty"}
let () =
  Client.call ~headers ~body \`${r} (Uri.of_string ${JSON.stringify(s)})
  >>= fun (_response, body) -> Cohttp_lwt.Body.to_string body >|= print_endline
  |> Lwt_main.run`;case"php-curl":return`<?php
$curl = curl_init();
curl_setopt_array($curl, [
    CURLOPT_URL => ${f(s)},
    CURLOPT_CUSTOMREQUEST => ${f(r)},
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [${a.map(([p,$])=>f(`${p}: ${$}`)).join(", ")}],${e?`
    CURLOPT_POSTFIELDS => ${f(e)},`:""}
]);
$response = curl_exec($curl);
if ($response === false) { throw new RuntimeException(curl_error($curl)); }
curl_close($curl);
echo $response;`;case"php-guzzle":return`<?php
require "vendor/autoload.php";

$client = new GuzzleHttp\\Client();
$response = $client->request(${f(r)}, ${f(s)}, [
    "headers" => ${i},${e?`
    "body" => ${f(e)},`:""}
]);
echo $response->getBody();`;case"php-http1":return`<?php
$request = new HttpRequest(${f(s)}, HttpRequest::METH_${r});
$request->setHeaders(${i});
${e?`$request->setBody(${f(e)});
`:""}$request->send();
echo $request->getResponseBody();`;case"php-http2":return`<?php
$client = new http\\Client();
$request = new http\\Client\\Request(${f(r)}, ${f(s)}, [
    "headers" => ${i},${e?`
    "body" => ${f(e)},`:""}
]);
$client->enqueue($request)->send();
echo $client->getResponse($request)->getBody();`;case"python":case"python-requests":return`import requests

url = ${JSON.stringify(s)}
headers = ${o}
${e?`payload = ${t}
`:""}response = requests.request(
    ${JSON.stringify(r)},
    url,
    headers=headers,${e?`
    data=payload,`:""}
)
print(response.status_code)
print(response.text)`;case"python3":return`import urllib.request

url = ${JSON.stringify(s)}
headers = ${o}
request = urllib.request.Request(
    url,
    headers=headers,
    method=${JSON.stringify(r)},${e?`
    data=${JSON.stringify(e)}.encode("utf-8"),`:""}
)
with urllib.request.urlopen(request) as response:
    print(response.status)
    print(response.read().decode("utf-8"))`;case"r":return`library(httr)

response <- VERB(
  ${JSON.stringify(r)},
  ${JSON.stringify(s)},
  add_headers(.headers = c(${a.map(([p,$])=>`${JSON.stringify(p)} = ${JSON.stringify($)}`).join(", ")}))${e?`,
  body = ${JSON.stringify(e)},
  encode = "raw"`:""}
)
content(response, "text")`;case"ruby-native":return`require "net/http"
require "uri"

uri = URI(${JSON.stringify(s)})
request = Net::HTTP::${r[0]}${r.slice(1).toLowerCase()}.new(uri)
${a.map(([p,$])=>`request[${JSON.stringify(p)}] = ${JSON.stringify($)}`).join(`
`)}
${e?`request.body = ${JSON.stringify(e)}
`:""}response = Net::HTTP.start(uri.hostname, uri.port, use_ssl: uri.scheme == "https") do |http|
  http.request(request)
end
puts response.body`;case"ruby-faraday":return`require "faraday"

response = Faraday.new do |connection|
${a.map(([p,$])=>`  connection.headers[${JSON.stringify(p)}] = ${JSON.stringify($)}`).join(`
`)}
end.run_request(${JSON.stringify(r.toLowerCase())}, ${JSON.stringify(s)}${e?`, ${JSON.stringify(e)}`:""})
puts response.body`}}function E(n,c){const r=n.method,s=R(n,c),e=w(n,c),u=j(n.reqBody||"",c);let a=`curl --request ${r} \\
  --url ${N(s)}`;return Object.entries(e).forEach(([o,t])=>{a+=` \\
  --header ${N(`${o}: ${t}`)}`}),C(r)&&u&&(a+=` \\
  --data ${N(u)}`),a}function ne(n,c){const{method:r,url:s,body:e,headerLines:u,jsHeaders:a,jsBody:o}=c;switch(n){case"fetch":case"node-fetch":return`fetch(${JSON.stringify(s)}, {
  method: ${JSON.stringify(r)},
  headers: ${a},${e?`
  body: ${o},`:""}
})
  .then(response => response.text())
  .then(console.log)
  .catch(console.error);`;case"axios":case"node-axios":return`import axios from "axios";

const response = await axios({
  method: ${JSON.stringify(r.toLowerCase())},
  url: ${JSON.stringify(s)},
  headers: ${a},${e?`
  data: ${o},`:""}
});
console.log(response.data);`;case"javascript-xhr":return`const xhr = new XMLHttpRequest();
xhr.open(${JSON.stringify(r)}, ${JSON.stringify(s)});
${u.map(([t,i])=>`xhr.setRequestHeader(${JSON.stringify(t)}, ${JSON.stringify(i)});`).join(`
`)}
xhr.onload = () => console.log(xhr.status, xhr.responseText);
xhr.onerror = () => console.error("Request failed");
xhr.send(${e?o:"null"});`;case"javascript-jquery":return`$.ajax({
  url: ${JSON.stringify(s)},
  method: ${JSON.stringify(r)},
  headers: ${a},${e?`
  data: ${o},
  contentType: "application/json",`:""}
}).done(data => console.log(data)).fail((xhr, status, error) => console.error(error));`;case"node-native":return`      const { request } = require(new URL(${JSON.stringify(s)}).protocol === "https:" ? "node:https" : "node:http");

const req = request(${JSON.stringify(s)}, {
  method: ${JSON.stringify(r)},
  headers: ${a}
}, res => {
  let data = "";
  res.setEncoding("utf8");
  res.on("data", chunk => data += chunk);
  res.on("end", () => console.log(data));
});
req.on("error", console.error);
${e?`req.write(${JSON.stringify(e)});
`:""}req.end();`;case"node-request":return`const request = require("request");

request({
  url: ${JSON.stringify(s)},
  method: ${JSON.stringify(r)},
  headers: ${a},${e?`
  body: ${JSON.stringify(e)},`:""}
}, (error, response, body) => {
  if (error) throw error;
  console.log(response.statusCode, body);
});`;case"node-unirest":return`const unirest = require("unirest");

unirest(${JSON.stringify(r)}, ${JSON.stringify(s)})
${u.map(([t,i])=>`  .header(${JSON.stringify(t)}, ${JSON.stringify(i)})`).join(`
`)}${e?`
  .send(${JSON.stringify(e)})`:""}
  .end(response => console.log(response.status, response.body));`}}function M(n,c,r){const s=ee(n,r);return ne(c,s)??te(c,s)??se(c,s)??re(c,s)??E(n,r)}function B(n){if(!n.trim())return null;try{return JSON.stringify(JSON.parse(n))}catch{return JSON.stringify(n)}}function v(n,c){return`Step ${n.flowStepNumber||c+1}: ${(n.name||n.url||"Request").replace(/[\r\n]/g," ")}`}function O(n){return n.replace(/[\r\n]/g," ")}function oe(n){return n==="http"?"###":["curl","httpie","wget","python","python3","python-requests","r","ruby-native","ruby-faraday","powershell-webrequest","powershell-restmethod"].includes(n)?"#":n==="clojure"?";":"//"}function ie(n,c,r,s="Flow",e=[]){const u=oe(c),a=e.map(t=>`${u} Skipped flow step: request "${O(t)}" was not found.`);if(!n.length)return[`${u} ${O(s)} has no available requests.`,...a].join(`
`);if(!["curl","fetch","axios","python"].includes(c))return[`${u} ${O(s)}`,...a,...n.flatMap((t,i)=>[`
${u} ${v(t,i)}`,M(t,c,r)])].join(`
`);if(c==="curl")return[`# ${O(s)}`,...a,...n.flatMap((t,i)=>[`
# ${v(t,i)}`,E(t,r)])].join(`
`);if(c==="fetch"){const t=[`// ${O(s)}`,...a,"async function runFlow() {"];return n.forEach((i,p)=>{const $=`response${p+1}`,y=`data${p+1}`,h=w(i,r),l=R(i,r),d=i.method.toUpperCase(),S=C(d)?B(j(i.reqBody||"",r)):null;t.push(`  // ${v(i,p)}`),S!==null&&t.push(`  const ${y}Input = ${S};`),t.push(`  const ${$} = await fetch(${JSON.stringify(l)}, {`),t.push(`    method: ${JSON.stringify(d)},`),Object.keys(h).length&&t.push(`    headers: ${JSON.stringify(h,null,2)},`),S!==null&&t.push(`    body: typeof ${y}Input === "string" ? ${y}Input : JSON.stringify(${y}Input),`),t.push("  });"),t.push(`  const ${y}Text = await ${$}.text();`,`  let ${y};`,`  try { ${y} = JSON.parse(${y}Text); } catch { ${y} = ${y}Text; }`)}),t.push("  return {"),n.forEach((i,p)=>t.push(`    response${p+1}, data${p+1},`)),t.push("  };","}","","runFlow().catch(console.error);"),t.join(`
`)}if(c==="axios"){const t=['import axios from "axios";',"",`// ${O(s)}`,...a,"async function runFlow() {"];return n.forEach((i,p)=>{const $=`response${p+1}`,y=w(i,r),h=R(i,r),l=i.method.toLowerCase(),d=C(l)?B(j(i.reqBody||"",r)):null;t.push(`  // ${v(i,p)}`),t.push(`  const ${$} = await axios({`,`    method: ${JSON.stringify(l)},`,`    url: ${JSON.stringify(h)},`),Object.keys(y).length&&t.push(`    headers: ${JSON.stringify(y,null,2)},`),d!==null&&t.push(`    data: ${d},`),t.push("  });",`  const data${p+1} = ${$}.data;`)}),t.push("  return ["),n.forEach((i,p)=>t.push(`    response${p+1}.data,`)),t.push("  ];","}","","runFlow().catch(console.error);"),t.join(`
`)}const o=["import json","import requests","",`# ${O(s)}`,...a];return n.forEach((t,i)=>{const p=`response${i+1}`,$=t.method.toLowerCase(),y=R(t,r),h=w(t,r),l=j(t.reqBody||"",r);let d="";if(C($)&&l)try{JSON.parse(l),d=`, json=json.loads(${JSON.stringify(l)})`}catch{d=`, data=${JSON.stringify(l)}`}o.push("",`# ${v(t,i)}`,`${p} = requests.request(`,`    ${JSON.stringify($.toUpperCase())},`,`    ${JSON.stringify(y)},`,`    headers=${JSON.stringify(h)},${d}`,")","try:",`    data${i+1} = ${p}.json()`,"except ValueError:",`    data${i+1} = ${p}.text`)}),o.push("",`flow_data = [${n.map((t,i)=>`data${i+1}`).join(", ")}]`),o.join(`
`)}const ae=[{group:"Shell",value:"curl",label:"Shell · cURL"},{group:"Shell",value:"httpie",label:"Shell · HTTPie"},{group:"Shell",value:"wget",label:"Shell · wget"},{group:"C",value:"c",label:"C · libcurl"},{group:"Clojure",value:"clojure",label:"Clojure · clj-http"},{group:"Crystal",value:"crystal",label:"Crystal · HTTP::Client"},{group:"C#",value:"csharp",label:"C# · HttpClient"},{group:"Go",value:"go",label:"Go · net/http"},{group:"HTTP",value:"http",label:"HTTP · Raw request"},{group:"Java",value:"java-asynchttp",label:"Java · AsyncHttpClient"},{group:"Java",value:"java-nethttp",label:"Java · HttpClient"},{group:"Java",value:"java-okhttp",label:"Java · OkHttp"},{group:"Java",value:"java-unirest",label:"Java · Unirest"},{group:"JavaScript",value:"javascript-xhr",label:"JavaScript · XHR"},{group:"JavaScript",value:"axios",label:"JavaScript · Axios"},{group:"JavaScript",value:"fetch",label:"JavaScript · Fetch"},{group:"JavaScript",value:"javascript-jquery",label:"JavaScript · jQuery"},{group:"Kotlin",value:"kotlin",label:"Kotlin · OkHttp"},{group:"Node.js",value:"node-native",label:"Node.js · Native"},{group:"Node.js",value:"node-request",label:"Node.js · request"},{group:"Node.js",value:"node-unirest",label:"Node.js · Unirest"},{group:"Node.js",value:"node-axios",label:"Node.js · Axios"},{group:"Node.js",value:"node-fetch",label:"Node.js · Fetch"},{group:"Objective-C",value:"objective-c",label:"Objective-C · NSURLSession"},{group:"OCaml",value:"ocaml",label:"OCaml · Cohttp"},{group:"PHP",value:"php-curl",label:"PHP · cURL"},{group:"PHP",value:"php-guzzle",label:"PHP · Guzzle"},{group:"PHP",value:"php-http1",label:"PHP · HTTP v1"},{group:"PHP",value:"php-http2",label:"PHP · HTTP v2"},{group:"PowerShell",value:"powershell-webrequest",label:"PowerShell · Invoke-WebRequest"},{group:"PowerShell",value:"powershell-restmethod",label:"PowerShell · Invoke-RestMethod"},{group:"Python",value:"python3",label:"Python · urllib (Python 3)"},{group:"Python",value:"python-requests",label:"Python · Requests"},{group:"R",value:"r",label:"R · httr"},{group:"Ruby",value:"ruby-native",label:"Ruby · Net::HTTP"},{group:"Ruby",value:"ruby-faraday",label:"Ruby · Faraday"},{group:"Rust",value:"rust",label:"Rust · reqwest"},{group:"Swift",value:"swift",label:"Swift · URLSession"}];function le(n,c,r){return M(n,c,r)}const ue={class:"sidebar-content-wrapper"},pe={class:"sidebar-header"},ce={class:"header-title"},de={class:"sidebar-body"},$e={class:"lang-selector"},he=["label"],ye=["value"],ge={class:"var-toggle-container"},fe={class:"toggle-label"},Se={class:"code-container"},be={class:"code-actions"},Ne={class:"lang-tag"},Oe={class:"code-block"},me=V({__name:"ExportSidebar",props:{tab:{},flow:{},flowRequests:{},missingFlowRequestIds:{},isOpen:{type:Boolean},envVariables:{}},emits:["close"],setup(n,{emit:c}){const r=n,s=c,{activeEnvironment:e}=Q(),u=T(()=>{var l;const h={};if((l=e.value)!=null&&l.variables)for(const d of e.value.variables)d.enabled&&d.key&&d.key.trim()&&(h[d.key.trim()]=d.value??"");return r.envVariables&&Object.assign(h,r.envVariables),h}),a=_("curl"),o=T(()=>{const h=new Map;for(const l of ae){const d=h.get(l.group)||[];d.push(l),h.set(l.group,d)}return[...h.entries()]}),t=_(!1),i=_(!1);function p(h){const l=u.value;return!l||Object.keys(l).length===0?h:h.replace(/\{\{\s*(.*?)\s*\}\}/g,(d,S)=>{const b=S.trim();return Object.prototype.hasOwnProperty.call(l,b)?l[b]:d})}const $=T(()=>{const h=i.value?p:void 0;return r.flow?ie(r.flowRequests||[],a.value,h,r.flow.name,r.missingFlowRequestIds):le(r.tab,a.value,h)});async function y(){try{await navigator.clipboard.writeText($.value),t.value=!0,setTimeout(()=>{t.value=!1},2e3)}catch(h){console.error("Erro ao copiar:",h)}}return(h,l)=>(m(),J("aside",{class:k(["export-sidebar",{open:n.isOpen}])},[g("div",ue,[g("div",pe,[g("div",ce,[P(H(K),{size:16,"aria-hidden":"true"}),l[3]||(l[3]=g("span",null,"Code Snippet",-1))]),g("button",{class:"close-btn",onClick:l[0]||(l[0]=d=>s("close")),title:"Fechar Sidebar"},[P(H(X),{size:16,weight:"bold","aria-hidden":"true"})])]),g("div",de,[g("div",$e,[l[4]||(l[4]=g("label",{for:"lang-select"},"Language / Library:",-1)),L(g("select",{id:"lang-select","onUpdate:modelValue":l[1]||(l[1]=d=>a.value=d),class:"select-input"},[(m(!0),J(x,null,U(o.value,([d,S])=>(m(),J("optgroup",{key:d,label:d},[(m(!0),J(x,null,U(S,b=>(m(),J("option",{key:b.value,value:b.value},q(b.label),9,ye))),128))],8,he))),128))],512),[[I,a.value]])]),g("div",ge,[g("label",fe,[L(g("input",{type:"checkbox","onUpdate:modelValue":l[2]||(l[2]=d=>i.value=d),class:"checkbox-input"},null,512),[[A,i.value]]),l[5]||(l[5]=g("span",null,"Replace Variables with its values",-1))])]),g("div",Se,[g("div",be,[g("span",Ne,q(a.value.toUpperCase()),1),g("button",{class:k(["copy-btn",{success:t.value}]),onClick:y},[t.value?(m(),D(H(Y),{key:0,size:14,"aria-hidden":"true"})):F("",!0),z(" "+q(t.value?"Copied!":"Copy"),1)],2)]),g("pre",Oe,[g("code",null,q($.value),1)])])])])],2))}}),we=Z(me,[["__scopeId","data-v-eb713eb5"]]);export{we as default};
