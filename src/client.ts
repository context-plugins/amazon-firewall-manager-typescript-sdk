import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AdminAccounts } from "./resources/admin-accounts.js";
import { AppsList } from "./resources/apps-list.js";
import { Compliance } from "./resources/compliance.js";
import { MemberAccounts } from "./resources/member-accounts.js";
import { NotificationChannel } from "./resources/notification-channel.js";
import { Operations } from "./resources/operations.js";
import { Policies } from "./resources/policies.js";
import { ProtocolsList } from "./resources/protocols-list.js";
import { Resources } from "./resources/resources.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Firewall Management Service. 5 operation(s).
 */
export class AmazonFirewallManagerClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #adminAccounts?: AdminAccounts;
  #appsList?: AppsList;
  #compliance?: Compliance;
  #memberAccounts?: MemberAccounts;
  #notificationChannel?: NotificationChannel;
  #operations?: Operations;
  #policies?: Policies;
  #protocolsList?: ProtocolsList;
  #resources?: Resources;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_FIREWALL_MANAGER_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonFirewallManagerClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get adminAccounts(): AdminAccounts {
    return (this.#adminAccounts ??= new AdminAccounts(this.#rawClient, this.#servers, this.#auth));
  }

  get appsList(): AppsList {
    return (this.#appsList ??= new AppsList(this.#rawClient, this.#servers, this.#auth));
  }

  get compliance(): Compliance {
    return (this.#compliance ??= new Compliance(this.#rawClient, this.#servers, this.#auth));
  }

  get memberAccounts(): MemberAccounts {
    return (this.#memberAccounts ??= new MemberAccounts(this.#rawClient, this.#servers, this.#auth));
  }

  get notificationChannel(): NotificationChannel {
    return (this.#notificationChannel ??= new NotificationChannel(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get policies(): Policies {
    return (this.#policies ??= new Policies(this.#rawClient, this.#servers, this.#auth));
  }

  get protocolsList(): ProtocolsList {
    return (this.#protocolsList ??= new ProtocolsList(this.#rawClient, this.#servers, this.#auth));
  }

  get resources(): Resources {
    return (this.#resources ??= new Resources(this.#rawClient, this.#servers, this.#auth));
  }
}
