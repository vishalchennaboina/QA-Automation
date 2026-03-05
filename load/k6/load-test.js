import http from 'k6/http';
import { check, sleep } from 'k6';


export const options = {

stages: [

{ duration: '10s', target: 20 },  // ramp up
{ duration: '30s', target: 20 },  // hold load
{ duration: '10s', target: 0 }    // ramp down

],

thresholds: {

http_req_duration: ['p(95)<2000'],  // 95% under 2 seconds
http_req_failed: ['rate<0.01']      // <1% errors

}

};

export default function () {

const url =
'https://with-bugs.practicesoftwaretesting.com/api/products/search?q=pliers';


let response = http.get(url);

check(response, {

'status is 200': (r) => r.status === 200,
'response time < 2s': (r) => r.timings.duration < 2000

});


sleep(1000);

}