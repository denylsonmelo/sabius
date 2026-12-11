import { atOnceUsers, global, scenario, simulation } from "@gatling.io/core";
import { http, status } from "@gatling.io/http";

export default simulation((setUp) => {
  const site = scenario("Smoke").exec(
    http("README").get("/").check(status().is(200)),
  );

  setUp(site.injectOpen(atOnceUsers(5)))
    .protocols(http.baseUrl("http://127.0.0.1:8000"))
    .assertions(
      global().allRequests().count().is(5),
      global().failedRequests().count().is(0),
      global().responseTime().max().lte(2000),
    );
});
