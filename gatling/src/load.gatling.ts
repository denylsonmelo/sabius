import {
  constantUsersPerSec,
  global,
  rampUsersPerSec,
  scenario,
  simulation,
} from "@gatling.io/core";
import { http, status } from "@gatling.io/http";

export default simulation((setUp) => {
  const site = scenario("Carga").exec(
    http("README").get("/").check(status().is(200)),
  );

  setUp(
    site.injectOpen(
      rampUsersPerSec(1).to(10).during(10),
      constantUsersPerSec(10).during(20),
    ),
  )
    .protocols(http.baseUrl("http://127.0.0.1:8000"))
    .assertions(
      global().allRequests().count().gte(200),
      global().failedRequests().percent().lte(1),
      global().responseTime().percentile3().lte(1000),
    );
});
