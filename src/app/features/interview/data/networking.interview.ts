import { InterviewTopic } from '../interview.model';

const topic: InterviewTopic = {
  key: 'networking',
  title: 'Networking & data',
  icon: 'pi pi-database',
  lede: 'How mobile apps talk to servers and keep data on the device: HTTP, APIs, real-time, auth, resilience, pagination, local databases and offline sync.',
  sections: [
    {
      id: 'http',
      title: 'HTTP fundamentals',
      short: 'HTTP',
      intro: 'The protocol every API call rides on.',
      questions: [
        {
          q: 'Which HTTP methods are idempotent, and why does it matter?',
          level: 'junior',
          a: '`GET`, `PUT`, `DELETE`, `HEAD` and `OPTIONS` are idempotent: repeating them leaves the server in the same state. `POST` is not, and `PATCH` is not guaranteed to be.',
          points: [
            'Idempotency is what makes automatic retries safe.',
            '`GET` and `HEAD` are also safe: they should not change server state at all.',
            'Use an idempotency key header to make a `POST` safe to retry.',
          ],
          code: {
            lang: 'plain',
            code: 'POST /payments\nIdempotency-Key: 6f1c2a9e-...\nContent-Type: application/json\n\n{"amount": 1999, "currency": "usd"}',
          },
          remember: 'Same request twice, same result: safe to retry.',
        },
        {
          q: 'What do the HTTP status code classes mean?',
          level: 'junior',
          a: '`1xx` informational, `2xx` success, `3xx` redirection, `4xx` client error and `5xx` server error.',
          points: [
            'Common ones: `200`, `201 Created`, `204 No Content`, `304 Not Modified`, `400`, `401`, `403`, `404`, `409`, `422`, `429`, `500`, `503`.',
            '`4xx` usually means do not retry unchanged; `5xx` and `429` are often retryable.',
            'Do not hide errors inside `200` responses: it breaks caching, monitoring and retries.',
          ],
          remember: '4xx: you broke it. 5xx: the server broke it.',
        },
        {
          q: 'What is the difference between 401 and 403?',
          level: 'junior',
          a: '`401 Unauthorized` means the request is not authenticated (missing or invalid credentials). `403 Forbidden` means the server knows who you are but you are not allowed.',
          points: [
            'On `401`, try refreshing the token once, then sign the user out.',
            'On `403`, refreshing will not help: show a permission message.',
          ],
          remember: '401: who are you? 403: I know you, and no.',
        },
        {
          q: 'Which headers do you deal with most in a mobile client?',
          level: 'mid',
          a: '`Authorization`, `Content-Type`, `Accept`, `Accept-Encoding`, `User-Agent`, caching headers (`Cache-Control`, `ETag`, `If-None-Match`) and `Retry-After`.',
          points: [
            'Add custom headers such as app version, platform and locale for support and server-side feature gating.',
            'Most clients handle gzip automatically; check before adding it by hand.',
            'Never log `Authorization` or cookie headers in production.',
          ],
          remember: 'Auth, content, caching, retry: the four header families.',
        },
        {
          q: 'How does HTTP caching with ETag work?',
          level: 'mid',
          a: 'The server returns an `ETag` for a resource. The client sends it back in `If-None-Match`, and if nothing changed the server answers `304 Not Modified` with no body.',
          points: [
            '`Cache-Control: max-age` lets the client skip the request entirely while fresh.',
            '`no-cache` means revalidate every time; `no-store` means never store.',
            '`URLSession` (`URLCache`) and OkHttp (`Cache`) support this out of the box; with `dio` you add an interceptor such as `dio_cache_interceptor`.',
          ],
          code: {
            lang: 'plain',
            code: 'GET /users/42\nIf-None-Match: "a1b2c3"\n\nHTTP/1.1 304 Not Modified\nETag: "a1b2c3"\nCache-Control: max-age=60',
          },
          remember: 'ETag in, 304 out: no body, less data.',
        },
        {
          q: 'What do HTTP/2 and HTTP/3 change for mobile apps?',
          level: 'senior',
          a: 'HTTP/2 multiplexes many requests over one TCP connection with header compression. HTTP/3 runs over QUIC (UDP), which removes TCP head-of-line blocking and survives network changes such as Wi-Fi to cellular.',
          points: [
            'Fewer connections mean less TLS handshake cost and battery use.',
            'Batching many small requests matters less with multiplexing.',
            '`URLSession` supports HTTP/3 natively; on Android use OkHttp or Cronet for QUIC.',
          ],
          remember: 'HTTP/2 multiplexes; HTTP/3 survives the network switch.',
        },
      ],
    },
    {
      id: 'api-styles',
      title: 'REST, GraphQL and gRPC',
      short: 'API styles',
      questions: [
        {
          q: 'What makes an API RESTful?',
          level: 'junior',
          a: 'Resources identified by URLs, standard HTTP methods for actions, stateless requests and meaningful status codes.',
          points: [
            'Nouns in paths (`/orders/12`), verbs in methods (`DELETE`).',
            'Statelessness means every request carries its own auth.',
            'Most "REST" APIs are pragmatic JSON over HTTP rather than strict REST.',
          ],
          remember: 'Nouns in the URL, verbs in the method.',
        },
        {
          q: 'How do you call a REST endpoint in Kotlin with Retrofit?',
          level: 'junior',
          a: 'Declare an interface with annotated `suspend` functions, build a `Retrofit` instance with a base URL and a converter, and call the functions from a coroutine.',
          code: {
            lang: 'kotlin',
            code: 'interface UserApi {\n    @GET("users/{id}")\n    suspend fun user(@Path("id") id: String): UserDto\n}\n\nval api = Retrofit.Builder()\n    .baseUrl("https://api.example.com/")\n    .addConverterFactory(Json.asConverterFactory("application/json".toMediaType()))\n    .build()\n    .create<UserApi>()',
          },
          points: [
            'Retrofit runs `suspend` calls off the main thread for you.',
            'Wrap results in a domain type so the UI does not depend on DTOs.',
          ],
          remember: 'Interface + annotations + converter = Retrofit.',
        },
        {
          q: 'When would you choose GraphQL over REST?',
          level: 'mid',
          a: 'When screens need data from many resources, clients need different shapes of the same data, or over-fetching is costly on mobile networks.',
          points: [
            'One request can fetch exactly the fields a screen needs.',
            'Trade-offs: harder HTTP caching (mostly `POST`), query cost control, and more server complexity.',
            'Clients such as Apollo (Kotlin, iOS) and `graphql_flutter`/Ferry provide normalized caches.',
          ],
          remember: 'GraphQL: ask for exactly what the screen needs.',
        },
        {
          q: 'What is gRPC and where does it fit on mobile?',
          level: 'mid',
          a: 'gRPC is an RPC framework using Protocol Buffers over HTTP/2. It gives typed, generated clients, compact binary payloads and streaming.',
          points: [
            'Good for high-volume or streaming internal APIs.',
            'Needs code generation and HTTP/2; harder to debug than JSON.',
            'Libraries: `grpc-kotlin`, `grpc-swift`, `grpc` for Dart.',
          ],
          remember: 'gRPC: typed contracts, binary payloads, streams.',
        },
        {
          q: 'How do you version an API without breaking old app installs?',
          level: 'senior',
          a: 'Make changes additive, version breaking changes (`/v2` or a header), and keep old versions alive as long as meaningful traffic uses them. Pair it with a minimum supported app version.',
          points: [
            'Old app versions live for years; you cannot force everyone to update.',
            'Clients must ignore unknown fields and handle unknown enum values.',
            'A force-update check (often via Remote Config) is the last resort.',
          ],
          remember: 'Add, never break; old apps live forever.',
        },
        {
          q: 'What is a Backend for Frontend (BFF), and why use one for mobile?',
          level: 'senior',
          a: 'A BFF is a server layer tailored to one client type. It aggregates and reshapes calls to backend services so the app makes fewer, smaller requests.',
          points: [
            'Reduces chattiness and payload size on slow networks.',
            'Moves logic you may need to change without an app release to the server.',
            'Cost: another service to own and keep in sync.',
          ],
          remember: 'BFF: one tailored API per client.',
        },
      ],
    },
    {
      id: 'realtime',
      title: 'WebSockets, SSE and real-time',
      short: 'Real-time',
      questions: [
        {
          q: 'What are the options for real-time updates in a mobile app?',
          level: 'junior',
          a: 'Polling, long polling, Server-Sent Events (SSE), WebSockets and push notifications. Choose based on direction, frequency and whether the app is in the foreground.',
          points: [
            'Polling is simple but wasteful.',
            'SSE is one-way, server to client, over plain HTTP.',
            'WebSockets are full duplex.',
            'Push notifications reach the app when it is not running.',
          ],
          remember: 'Foreground: socket or SSE. Background: push.',
        },
        {
          q: 'How do WebSockets differ from SSE?',
          level: 'mid',
          a: 'WebSockets upgrade an HTTP connection into a bidirectional message channel. SSE keeps a normal HTTP response open and streams text events from server to client only.',
          points: [
            'SSE has built-in reconnection and event IDs; WebSockets need your own.',
            'SSE works well for feeds and LLM token streaming; WebSockets for chat and collaboration.',
            'Both need a fallback plan when connections drop.',
          ],
          remember: 'SSE talks one way; WebSockets talk both ways.',
        },
        {
          q: 'How do you open a WebSocket with URLSession?',
          level: 'mid',
          a: 'Create a `URLSessionWebSocketTask`, call `resume()`, then send and receive messages with async methods in a loop.',
          code: {
            lang: 'swift',
            code: 'let task = URLSession.shared.webSocketTask(with: url)\ntask.resume()\ntry await task.send(.string("{\\"type\\":\\"join\\"}"))\n\nwhile true {\n    switch try await task.receive() {\n    case .string(let text): handle(text)\n    case .data(let data): handle(data)\n    @unknown default: break\n    }\n}',
          },
          points: [
            'Use `sendPing` periodically to detect dead connections.',
            'On Android use OkHttp `WebSocket` or Ktor; in Flutter `web_socket_channel`.',
          ],
          remember: 'Resume, send, loop on receive.',
        },
        {
          q: 'How would you build a reliable chat connection on mobile?',
          level: 'senior',
          a: 'Use a WebSocket in the foreground with heartbeats, reconnect with exponential backoff and jitter, resume from the last received message ID, and fall back to push notifications in the background.',
          points: [
            'Queue outgoing messages locally with client-generated IDs so retries do not duplicate.',
            'Re-sync missed messages over REST after reconnecting.',
            'Close the socket when backgrounded; the OS will suspend it anyway.',
            'React to connectivity changes, but do not trust them blindly: verify with a real request.',
          ],
          remember: 'Heartbeat, backoff, resume from last ID.',
        },
        {
          q: 'Why can you not keep a socket open in the background on iOS or Android?',
          level: 'senior',
          a: 'Both systems suspend or restrict background apps to save battery. Long-lived connections are cut, so background delivery must use push notifications or scheduled work.',
          points: [
            'iOS suspends apps seconds after backgrounding unless a specific mode applies (VoIP with PushKit, audio, location).',
            'Android Doze and app standby restrict network access; foreground services need a valid type and a visible notification.',
            'Design the server to deliver through push when the socket is gone.',
          ],
          remember: 'The OS owns the background: use push.',
        },
      ],
    },
    {
      id: 'serialization',
      title: 'JSON and serialization',
      short: 'JSON',
      questions: [
        {
          q: 'How do you parse JSON in Swift?',
          level: 'junior',
          a: 'Make the model conform to `Codable` and decode with `JSONDecoder`. Use `CodingKeys` or a key decoding strategy when names differ.',
          code: {
            lang: 'swift',
            code: 'struct User: Codable {\n    let id: Int\n    let fullName: String\n}\n\nlet decoder = JSONDecoder()\ndecoder.keyDecodingStrategy = .convertFromSnakeCase\nlet user = try decoder.decode(User.self, from: data)',
          },
          remember: 'Codable + JSONDecoder, keys mapped once.',
        },
        {
          q: 'What are the common JSON options in Dart and Kotlin?',
          level: 'junior',
          a: 'Dart uses `json_serializable` or `freezed` with code generation (or hand-written `fromJson`). Kotlin uses `kotlinx.serialization`, Moshi or Gson.',
          points: [
            'Prefer code generation over reflection: faster and safer with obfuscation.',
            'Gson ignores Kotlin null safety and default values; prefer `kotlinx.serialization` or Moshi for new code.',
            'Dart macros were dropped, so `build_runner` code generation is still the norm.',
          ],
          remember: 'Generate the parsing code; do not hand-roll it everywhere.',
        },
        {
          q: 'Why separate DTOs from domain models?',
          level: 'mid',
          a: 'DTOs mirror the wire format; domain models mirror what the app needs. Mapping between them isolates the app from API changes and naming quirks.',
          points: [
            'The API can rename a field without touching UI code.',
            'You can validate and normalize data at one boundary.',
            'Cost: extra mapping code; skip it for trivial apps.',
          ],
          remember: 'Wire shape and app shape are not the same thing.',
        },
        {
          q: 'How do you handle unknown enum values or missing fields from the API?',
          level: 'mid',
          a: 'Decode defensively: give fields defaults, make optional what can be absent, and map unknown enum values to an `unknown` case instead of failing the whole response.',
          code: {
            lang: 'dart',
            code: "@JsonEnum()\nenum OrderStatus {\n  pending,\n  shipped,\n  @JsonValue('delivered') delivered,\n  unknown,\n}\n\n@JsonKey(unknownEnumValue: OrderStatus.unknown)\nfinal OrderStatus status;",
          },
          points: [
            'Old app versions will meet new server values; failing hard breaks them.',
            'In `kotlinx.serialization` use `ignoreUnknownKeys = true` and `coerceInputValues = true`.',
          ],
          remember: 'Be liberal in what you accept from the server.',
        },
        {
          q: 'How do you parse a large JSON payload without freezing the UI?',
          level: 'senior',
          a: 'Decode off the main thread: `Isolate.run` or `compute` in Flutter, `Dispatchers.Default` in Kotlin, and a background task or actor in Swift. For huge data, stream or paginate instead.',
          code: {
            lang: 'dart',
            code: 'final users = await Isolate.run(() {\n  final list = jsonDecode(body) as List;\n  return list.map((e) => User.fromJson(e)).toList();\n});',
          },
          points: [
            'Main-thread parsing of a few MB causes dropped frames.',
            'Consider Protocol Buffers or smaller pages if payloads are routinely large.',
          ],
          remember: 'Big JSON belongs off the main thread.',
        },
        {
          q: 'How do you handle dates and money in API payloads?',
          level: 'senior',
          a: 'Send dates as ISO 8601 strings in UTC (or epoch milliseconds) and convert to local time only for display. Send money as integer minor units or decimal strings with a currency code, never floats.',
          points: [
            'Floating point cannot represent `0.1` exactly.',
            'Use `Decimal` in Swift and `BigDecimal` in Kotlin for calculations.',
            'Agree on one date format across all endpoints and configure the decoder once.',
          ],
          remember: 'UTC strings for time, integers for money.',
        },
      ],
    },
    {
      id: 'auth',
      title: 'Authentication flows',
      short: 'Auth',
      questions: [
        {
          q: 'What is a JWT and what does it contain?',
          level: 'junior',
          a: 'A JSON Web Token is a signed, Base64URL-encoded token with a header, a payload of claims (such as `sub`, `exp`, `iat`) and a signature.',
          points: [
            'It is signed, not encrypted: anyone can read the payload.',
            'The server verifies the signature; the client should not trust its own decoding for security decisions.',
            'Never put secrets in the payload.',
          ],
          remember: 'JWT: readable by anyone, forgeable by no one.',
        },
        {
          q: 'Why use both access tokens and refresh tokens?',
          level: 'junior',
          a: 'Access tokens are short-lived and sent on every request, limiting damage if leaked. Refresh tokens are long-lived, sent only to the auth server, and used to get new access tokens.',
          points: [
            'Refresh token rotation issues a new refresh token on each use and detects reuse.',
            'Revoking the refresh token signs the device out.',
          ],
          remember: 'Short access, long refresh, rotate on use.',
        },
        {
          q: 'Where should a mobile app store tokens?',
          level: 'mid',
          a: 'In the platform secure storage: the Keychain on iOS and Keystore-backed encrypted storage on Android. In Flutter, `flutter_secure_storage` wraps both.',
          points: [
            'Never store tokens in `UserDefaults`, plain `SharedPreferences` or logs.',
            'Choose the Keychain accessibility class carefully, for example `afterFirstUnlockThisDeviceOnly`.',
            'Keychain items survive app reinstall on iOS; clear them on first launch if needed.',
          ],
          remember: 'Tokens live in the Keychain or Keystore, nowhere else.',
        },
        {
          q: 'How does OAuth 2.0 Authorization Code with PKCE work?',
          level: 'mid',
          a: 'The app creates a random `code_verifier` and sends its SHA-256 hash as `code_challenge` with the authorization request. After login, it exchanges the returned code plus the original verifier for tokens, proving it started the flow.',
          points: [
            'PKCE replaces the client secret, which a mobile app cannot keep.',
            'Use the system browser (`ASWebAuthenticationSession`, Custom Tabs), not an embedded WebView.',
            'Libraries: AppAuth (iOS, Android), `flutter_appauth`.',
          ],
          code: {
            lang: 'plain',
            code: 'GET /authorize?response_type=code\n  &client_id=app&redirect_uri=com.example:/cb\n  &code_challenge=E9Melhoa...&code_challenge_method=S256\n\nPOST /token\n  grant_type=authorization_code&code=abc\n  &code_verifier=dBjftJeZ4CVP...',
          },
          remember: 'Hash first, prove later: PKCE replaces the secret.',
        },
        {
          q: 'How do you refresh tokens automatically when many requests fail with 401 at once?',
          level: 'senior',
          a: 'Use an interceptor or authenticator that serializes refresh: the first 401 triggers one refresh, other requests wait for it, then all retry with the new token. If refresh fails, sign out.',
          code: {
            lang: 'kotlin',
            code: 'class TokenAuthenticator(private val auth: AuthRepo) : Authenticator {\n    override fun authenticate(route: Route?, response: Response): Request? {\n        if (responseCount(response) >= 2) return null\n        val token = synchronized(this) { auth.refreshIfStale(response.request) }\n            ?: return null\n        return response.request.newBuilder()\n            .header("Authorization", "Bearer $token")\n            .build()\n    }\n}',
          },
          points: [
            'Without a lock, parallel refreshes invalidate each other under rotation.',
            'Compare the failing token with the current one to skip unnecessary refreshes.',
            'In `dio`, use `QueuedInterceptor`; in Swift, an `actor` holding one refresh `Task`.',
          ],
          remember: 'One refresh, everyone waits, everyone retries.',
        },
        {
          q: 'How would you protect an API from requests that do not come from your genuine app?',
          level: 'senior',
          a: 'Use platform attestation such as App Attest/DeviceCheck on iOS and Play Integrity on Android (or Firebase App Check on top), verified on the server. Combine it with rate limiting and user auth.',
          points: [
            'API keys inside the app are extractable; treat them as public.',
            'Certificate pinning hinders interception but adds rotation risk; pin public keys with backups if you pin.',
            'Attestation raises the cost of abuse; it does not make it impossible.',
          ],
          remember: 'Anything in the binary is public: attest, verify on the server.',
        },
      ],
    },
    {
      id: 'resilience',
      title: 'Errors, retries and timeouts',
      short: 'Resilience',
      questions: [
        {
          q: 'What kinds of errors should a network layer distinguish?',
          level: 'junior',
          a: 'No connectivity, timeout, server errors (`5xx`), client errors (`4xx`, including auth), and parsing errors. Each needs different handling and different messages.',
          points: [
            'Map them to a small sealed error type the UI can switch on.',
            'Show the user something actionable, not a raw exception.',
          ],
          remember: 'Different failures, different responses.',
        },
        {
          q: 'How do you configure timeouts?',
          level: 'junior',
          a: 'Set connect, receive/read and overall request timeouts on the client. Defaults are often too long for mobile UX, such as 60 seconds in `URLSession`.',
          code: {
            lang: 'dart',
            code: "final dio = Dio(BaseOptions(\n  baseUrl: 'https://api.example.com',\n  connectTimeout: const Duration(seconds: 10),\n  receiveTimeout: const Duration(seconds: 20),\n));",
          },
          points: [
            'Uploads and downloads need longer timeouts than JSON calls.',
            'In OkHttp use `callTimeout` for the whole call.',
          ],
          remember: 'Fail fast enough that the user is not left waiting.',
        },
        {
          q: 'What is exponential backoff with jitter?',
          level: 'mid',
          a: 'After each failure, wait exponentially longer (for example 1 s, 2 s, 4 s) plus a random amount, up to a cap and a maximum number of attempts.',
          code: {
            lang: 'kotlin',
            code: 'suspend fun <T> retrying(times: Int = 4, block: suspend () -> T): T {\n    var delayMs = 500L\n    repeat(times - 1) {\n        try { return block() } catch (e: IOException) { }\n        delay(Random.nextLong(delayMs / 2, delayMs))\n        delayMs = (delayMs * 2).coerceAtMost(8_000)\n    }\n    return block()\n}',
          },
          points: [
            'Jitter stops thousands of clients from retrying at the same instant.',
            'Honor the `Retry-After` header on `429` and `503`.',
          ],
          remember: 'Wait longer each time, and never in lockstep.',
        },
        {
          q: 'Which requests are safe to retry automatically?',
          level: 'mid',
          a: 'Idempotent requests that failed with a network error, timeout, `429` or `5xx`. Retry non-idempotent requests only when they carry an idempotency key.',
          points: [
            'Never auto-retry `400`, `401` (except after a refresh), `403`, `404` or `422`.',
            'A timeout does not mean the server did nothing: the payment may have gone through.',
          ],
          remember: 'Retry only what is safe to repeat.',
        },
        {
          q: 'How do you cancel in-flight requests when the user leaves a screen?',
          level: 'mid',
          a: 'Tie the request to the screen lifecycle: `viewModelScope` in Android cancels coroutines, Swift `.task` cancels its task when the view disappears, and in `dio` you use a `CancelToken`.',
          points: [
            'Cancellation saves data and battery and avoids updating disposed UI.',
            'Swift and Kotlin cancellation is cooperative: check it in long loops.',
          ],
          remember: 'The request should die with the screen.',
        },
        {
          q: 'How would you design a network layer for a large app?',
          level: 'senior',
          a: 'One configured client, interceptors for auth, logging and headers, typed API definitions, a result or error type mapped at the boundary, and repositories that combine network and cache. Features depend on repositories, not the HTTP client.',
          points: [
            'Interceptors keep cross-cutting concerns in one place.',
            'Inject the client so tests can use a fake server (MockWebServer, `URLProtocol` stubs, `http_mock_adapter`).',
            'Add metrics: latency, error rates and payload sizes per endpoint.',
          ],
          remember: 'One client, interceptors, repositories on top.',
        },
        {
          q: 'What is a circuit breaker and would you use one in an app?',
          level: 'senior',
          a: 'A circuit breaker stops calling a failing dependency for a while after repeated failures, then probes before resuming. In apps a simple version helps avoid hammering a down backend or draining battery.',
          points: [
            'States: closed (normal), open (fail fast), half-open (probe).',
            'Often a server-side concern; on the client, backoff plus a kill switch via Remote Config may be enough.',
          ],
          remember: 'Stop knocking on a door that is clearly closed.',
        },
      ],
    },
    {
      id: 'pagination',
      title: 'Pagination',
      short: 'Pagination',
      questions: [
        {
          q: 'What is the difference between offset and cursor pagination?',
          level: 'junior',
          a: 'Offset pagination asks for `page` or `offset` plus `limit`. Cursor pagination passes an opaque token pointing to the last item seen.',
          points: [
            'Offsets skip or duplicate items when data changes between pages.',
            'Cursors are stable and fast on large tables.',
            'Offsets allow jumping to page N; cursors do not.',
          ],
          code: {
            lang: 'plain',
            code: 'GET /posts?limit=20&cursor=eyJpZCI6MTIzfQ\n\n{"items": [...], "nextCursor": "eyJpZCI6MTAzfQ"}',
          },
          remember: 'Feeds change: prefer cursors.',
        },
        {
          q: 'How do you implement infinite scroll?',
          level: 'junior',
          a: 'Load the first page, then request the next one when the user scrolls near the end of the list. Track loading, error and end-of-list states, and ignore duplicate triggers while a load is in flight.',
          points: [
            'Prefetch a few items before the end so it feels seamless.',
            'Show a retry row on failure instead of breaking the list.',
          ],
          remember: 'Near the end, load more, but only once.',
        },
        {
          q: 'What does Jetpack Paging 3 give you?',
          level: 'mid',
          a: 'A `PagingSource` loads pages, `Pager` exposes a `Flow<PagingData>`, and `LazyPagingItems` renders it in Compose with built-in load states, retry and caching.',
          points: [
            '`RemoteMediator` pages from the network into Room, making Room the source of truth.',
            'Flutter equivalents include `infinite_scroll_pagination`; on iOS you usually write it yourself.',
          ],
          remember: 'PagingSource loads, Pager streams, Compose renders.',
        },
        {
          q: 'How do you combine pagination with an offline cache?',
          level: 'senior',
          a: 'Make the local database the single source of truth: network pages are written into it, and the UI observes the database. Store the next cursor alongside the data, and clear or merge on refresh.',
          points: [
            'This is exactly the Paging 3 `RemoteMediator` pattern.',
            'Keep stable sort keys locally so inserted items land in the right place.',
            'Decide how long cached pages stay valid before forcing a refresh.',
          ],
          remember: 'Network fills the database; the UI reads the database.',
        },
        {
          q: 'How would you keep a paginated feed consistent when new items arrive?',
          level: 'senior',
          a: 'Page backward with a stable cursor so older pages do not shift, and fetch new items separately (pull to refresh or a "new posts" banner) using a "since" cursor.',
          points: [
            'Do not jump the scroll position when inserting at the top.',
            'Deduplicate by ID when pages overlap.',
          ],
          remember: 'Old pages stay put; new items come from the top.',
        },
      ],
    },
    {
      id: 'storage',
      title: 'Local storage and databases',
      short: 'Storage',
      questions: [
        {
          q: 'What local storage options exist, and when do you use each?',
          level: 'junior',
          a: 'Key-value stores for small settings, secure storage for secrets, files for blobs and media, and a database for structured, queryable data.',
          points: [
            'Key-value: `UserDefaults`, DataStore, `shared_preferences`.',
            'Secure: Keychain, Keystore, `flutter_secure_storage`.',
            'Database: SQLite via Room, SwiftData/Core Data, GRDB, Drift.',
          ],
          remember: 'Settings, secrets, files, tables: four different homes.',
        },
        {
          q: 'Why prefer DataStore over SharedPreferences on Android?',
          level: 'junior',
          a: 'DataStore is asynchronous, uses coroutines and `Flow`, and is transactional. SharedPreferences can block the main thread and has weaker consistency guarantees.',
          points: [
            'Preferences DataStore for key-value; Proto DataStore for typed schemas.',
            'Neither is meant for large or relational data.',
          ],
          remember: 'DataStore: async, observable, safe.',
        },
        {
          q: 'How do you define a table and query with Room?',
          level: 'mid',
          a: 'Annotate a data class with `@Entity`, write a `@Dao` with SQL queries checked at compile time, and return `Flow` for observable results.',
          code: {
            lang: 'kotlin',
            code: '@Entity\ndata class Note(@PrimaryKey val id: String, val title: String, val updatedAt: Long)\n\n@Dao\ninterface NoteDao {\n    @Query("SELECT * FROM Note ORDER BY updatedAt DESC")\n    fun observeAll(): Flow<List<Note>>\n\n    @Upsert\n    suspend fun upsert(notes: List<Note>)\n}',
          },
          points: [
            'Room now supports Kotlin Multiplatform as well.',
            'Drift offers the same compile-time-checked SQL for Dart.',
          ],
          remember: 'Entity, Dao, Flow: Room in three words.',
        },
        {
          q: 'How does SwiftData compare with Core Data?',
          level: 'mid',
          a: 'SwiftData is a Swift-first layer built on Core Data concepts: you mark models with `@Model` and query with `@Query` in SwiftUI. Core Data is older and more mature, with finer control.',
          code: {
            lang: 'swift',
            code: '@Model\nfinal class Note {\n    var title: String\n    var updatedAt: Date\n    init(title: String, updatedAt: Date = .now) {\n        self.title = title\n        self.updatedAt = updatedAt\n    }\n}\n\n@Query(sort: \\Note.updatedAt, order: .reverse) var notes: [Note]',
          },
          points: [
            'SwiftData requires iOS 17 or later.',
            'Core Data or GRDB still make sense for complex migrations or heavy batch work.',
            'Both can sync with CloudKit.',
          ],
          remember: 'SwiftData: Core Data with Swift macros.',
        },
        {
          q: 'How do you choose between Drift, Isar, Hive and sqflite in Flutter?',
          level: 'mid',
          a: 'Drift for relational data with typed SQL, migrations and streams. `sqflite` for raw SQLite. Hive or Isar for simple, fast NoSQL objects, though check their maintenance status before adopting.',
          points: [
            'The original Hive and Isar saw maintenance gaps; community forks (such as `hive_ce`) exist.',
            'ObjectBox and Realm are other options, with their own trade-offs.',
            'Relational data in a key-value store gets painful as the app grows.',
          ],
          remember: 'Relational data wants SQL: Drift by default.',
        },
        {
          q: 'How do you handle database schema migrations safely?',
          level: 'senior',
          a: 'Version the schema, write explicit migrations for every version step, and test upgrades from each released version with real data. Never rely on destructive fallback for user data.',
          points: [
            'Room exports schema JSON and has `MigrationTestHelper`; Drift has schema dumps and step-by-step migrations; SwiftData uses `VersionedSchema` and `SchemaMigrationPlan`.',
            'Users skip versions: migrate from v1 to v5, not just v4 to v5.',
            'Run heavy migrations before showing the main UI, with progress if needed.',
          ],
          remember: 'Every released schema must upgrade cleanly.',
        },
        {
          q: 'How do you keep database work from blocking the UI?',
          level: 'senior',
          a: 'Run queries and writes off the main thread, batch writes in transactions, index columns you filter or sort on, and observe queries reactively instead of re-querying.',
          points: [
            'Room forbids main-thread queries by default.',
            'In SwiftData or Core Data use a background `ModelActor` or context for large imports.',
            'A single transaction for 1,000 inserts is far faster than 1,000 transactions.',
          ],
          remember: 'Off the main thread, in transactions, with indexes.',
        },
      ],
    },
    {
      id: 'offline',
      title: 'Caching, offline and sync',
      short: 'Offline',
      questions: [
        {
          q: 'What does offline-first mean?',
          level: 'junior',
          a: 'The app reads from and writes to local storage first and treats the network as a background sync mechanism. The UI works without connectivity and updates when data syncs.',
          points: [
            'The local database is the single source of truth.',
            'Users see cached data instantly instead of a spinner.',
          ],
          remember: 'Local first, network eventually.',
        },
        {
          q: 'What caching strategies can a repository use?',
          level: 'junior',
          a: 'Cache-first, network-first, stale-while-revalidate and cache-only or network-only. Stale-while-revalidate is a common default: show cached data immediately, then refresh it.',
          points: [
            'Add a time-to-live so stale data is refreshed.',
            'Network-first suits data that must be current, such as balances.',
          ],
          remember: 'Show stale now, fresh soon.',
        },
        {
          q: 'How do you queue writes made while offline?',
          level: 'mid',
          a: 'Apply the change locally, record it in an outbox table, and let a background worker send pending operations in order when connectivity returns.',
          points: [
            'Use client-generated IDs (UUIDs) so retries are idempotent.',
            'Use WorkManager with network constraints on Android and `BGTaskScheduler` on iOS; in Flutter, `workmanager`.',
            'Mark items as pending in the UI until confirmed.',
          ],
          remember: 'Write locally, queue in an outbox, flush when online.',
        },
        {
          q: 'How do you detect connectivity reliably?',
          level: 'mid',
          a: 'Use `NWPathMonitor` on iOS, `ConnectivityManager` callbacks on Android, or `connectivity_plus` in Flutter, but treat them as hints. Being on Wi-Fi does not mean the internet is reachable.',
          points: [
            'The real test is whether a request succeeds.',
            'Do not block requests based only on the monitor; let them fail and retry.',
          ],
          remember: 'Connected is a hint; a successful request is proof.',
        },
        {
          q: 'How do you sync only changes instead of downloading everything?',
          level: 'senior',
          a: 'Use delta sync: the client sends the last sync token or timestamp and the server returns created, updated and deleted records since then.',
          code: {
            lang: 'plain',
            code: 'GET /sync?since=2026-12-01T10:00:00Z\n\n{\n  "upserts": [{"id": "n1", "title": "Plan", "version": 7}],\n  "deletes": ["n9"],\n  "nextSince": "2026-12-07T08:30:00Z"\n}',
          },
          points: [
            'Deletions need tombstones on the server, or they are never synced.',
            'Use a server-issued token rather than the device clock.',
            'Have a full re-sync fallback when the token expires.',
          ],
          remember: 'Ask what changed since last time, including deletes.',
        },
        {
          q: 'How do you resolve conflicts when the same record is edited on two devices?',
          level: 'senior',
          a: 'Pick a strategy per data type: last-write-wins with versions, server-wins, field-level merges, or asking the user. For collaborative data, CRDTs merge automatically.',
          points: [
            'Use a version number or ETag so the server can reject stale updates with `409 Conflict`.',
            'Last-write-wins is simple but silently loses data; device clocks are unreliable.',
            'Field-level merging avoids most real conflicts.',
            'Ready-made options: Firestore, CloudKit, PowerSync, Couchbase Lite.',
          ],
          remember: 'Detect with versions, resolve by policy, never silently lose.',
        },
        {
          q: 'How would you make a note-taking app work fully offline?',
          level: 'senior',
          a: 'Store notes in a local database as the source of truth, record edits in an outbox with client IDs and versions, sync deltas in the background, and resolve conflicts with field-level merge or user choice.',
          points: [
            'The UI observes the database, so sync results appear automatically.',
            'Show sync status per note and globally.',
            'Test with airplane mode, killed apps mid-sync and two devices editing at once.',
          ],
          remember: 'Database as truth, outbox for writes, deltas for reads.',
        },
      ],
    },
    {
      id: 'network-security',
      title: 'Network security',
      short: 'Security',
      intro: 'How mobile apps protect data in transit and resist interception and tampering.',
      questions: [
        {
          q: 'Why must apps use HTTPS for all traffic?',
          level: 'junior',
          a: 'HTTPS encrypts traffic with TLS and verifies the server\'s identity, so attackers on the same network cannot read or modify requests. Plain HTTP exposes tokens and personal data on public Wi-Fi.',
          points: [
            'TLS gives confidentiality, integrity and server authentication.',
            'Use TLS 1.2 or newer; prefer TLS 1.3.',
          ],
          remember: 'No HTTPS, no privacy.',
        },
        {
          q: 'How do Android and iOS block cleartext traffic by default?',
          level: 'junior',
          a: 'Android blocks cleartext HTTP by default for modern target SDKs, configured through a Network Security Config XML. iOS App Transport Security (ATS) requires HTTPS with strong TLS unless you add exceptions in Info.plist.',
          points: [
            'Scope exceptions to specific domains, never allow all.',
            'App Review may ask you to justify broad ATS exceptions.',
          ],
          code: {
            lang: 'plain',
            code: '<!-- res/xml/network_security_config.xml -->\n<network-security-config>\n    <base-config cleartextTrafficPermitted="false" />\n    <domain-config cleartextTrafficPermitted="true">\n        <domain includeSubdomains="false">10.0.2.2</domain>\n    </domain-config>\n</network-security-config>',
          },
          remember: 'Cleartext is off unless you opt in.',
        },
        {
          q: 'What is a man-in-the-middle attack and how does TLS prevent it?',
          level: 'mid',
          a: 'An attacker sits between the app and the server, reading or altering traffic. TLS prevents it by checking that the server\'s certificate chains to a trusted CA and matches the hostname, so an impostor cannot present a valid certificate.',
          points: [
            'Never disable certificate or hostname verification, even "temporarily".',
            'A user-installed or compromised CA can still enable interception.',
          ],
          remember: 'Trusted chain plus matching hostname.',
        },
        {
          q: 'How do you implement certificate pinning, and what are the risks?',
          level: 'mid',
          a: 'Pin the hash of the server\'s public key (SPKI) so the app only trusts certificates with that key, using OkHttp `CertificatePinner`, Android Network Security Config, or a `URLSession` delegate on iOS. The risk is bricking the app if the key rotates, so always ship backup pins and an expiry plan.',
          points: [
            'Pin public keys, not leaf certificates.',
            'Include at least one backup key you control.',
            'Weigh it against operational cost; many apps rely on standard TLS alone.',
          ],
          code: {
            lang: 'kotlin',
            code: 'val pinner = CertificatePinner.Builder()\n    .add("api.example.com", "sha256/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=")\n    .add("api.example.com", "sha256/BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB=")\n    .build()\n\nval client = OkHttpClient.Builder().certificatePinner(pinner).build()',
          },
          remember: 'Pin the key, keep a backup.',
        },
        {
          q: 'Why should you never ship API secrets in the app binary?',
          level: 'senior',
          a: 'Anything in the app can be extracted by decompiling or by inspecting traffic on a device the attacker controls. Keep real secrets on your backend and have the app call your server, which talks to third-party APIs on its behalf.',
          points: [
            'Obfuscation only slows attackers down.',
            'Use short-lived, user-scoped tokens instead of static keys.',
            'Restrict any key that must ship, for example by app signature or bundle ID.',
          ],
          remember: 'The client is hostile territory.',
        },
        {
          q: 'How can the backend verify that requests come from your genuine app?',
          level: 'senior',
          a: 'Use platform attestation: Play Integrity API on Android and App Attest with DeviceCheck on iOS. The app gets a signed token from the platform, and the server verifies it before trusting the request.',
          points: [
            'Verification must happen on the server, not in the app.',
            'Treat attestation as one risk signal, combined with rate limiting and auth.',
            'Cache verdicts and handle failures gracefully to avoid locking out real users.',
          ],
          remember: 'Let the platform vouch, let the server decide.',
        },
      ],
    },
  ],
};

export default topic;
