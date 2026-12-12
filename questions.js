// Computer Networks Final Practice Question Bank
window.QUIZ_CATALOG = window.QUIZ_CATALOG || [];
window.QUIZ_CATALOG.push({
  id: 'networks',
  badge: 'COMPUTER NETWORKS',
  title: 'FINAL PRACTICE',
  tagline: 'Instant feedback. Master every layer.',
  description: '108 focused multiple-choice questions spanning protocol design, HTTP & DNS, P2P & sockets, TCP/UDP, IPv4/IPv6, routing algorithms, Ethernet LANs, wireless & 4G mobility, and network security.',
  ribbon: 'APPLICATION · TRANSPORT · NETWORK · LINK · WIRELESS · SECURITY',
  examDurationSec: 2 * 3600 + 15 * 60,
  sections: [
  {
    "id": 1,
    "name": "Network Fundamentals & Delay",
    "short": "Fundamentals"
  },
  {
    "id": 2,
    "name": "Application Layer: HTTP, Email & DNS",
    "short": "App Layer"
  },
  {
    "id": 3,
    "name": "P2P, Streaming, CDNs & Sockets",
    "short": "P2P & Sockets"
  },
  {
    "id": 4,
    "name": "Transport Layer: UDP & TCP",
    "short": "Transport"
  },
  {
    "id": 5,
    "name": "Network Layer: Data Plane & IP",
    "short": "IP Data Plane"
  },
  {
    "id": 6,
    "name": "Network Layer: Control Plane, Routing & ICMP",
    "short": "Routing & ICMP"
  },
  {
    "id": 7,
    "name": "Link Layer & LANs",
    "short": "Link Layer"
  },
  {
    "id": 8,
    "name": "Wireless & Mobile Networks",
    "short": "Wireless & Mobile"
  },
  {
    "id": 9,
    "name": "Network Security & Cryptography",
    "short": "Security & Crypto"
  }
],
  questions: [
  {
    "id": 1,
    "section": 1,
    "topic": "Protocols & Standards",
    "question": "What does a computer network protocol primarily specify?",
    "options": [
      "The physical cable length, voltage tolerance, and pin geometry of a link",
      "Message format, message order, and actions taken on transmission or receipt",
      "The routing table entries installed by an ISP on its border gateway routers",
      "The maximum memory buffer allocated to each browser tab on an end host"
    ],
    "answer": 1,
    "explanation": "A protocol defines the format and ordering of exchanged messages plus the actions taken when messages are sent or received. Physical cable specs, ISP routing tables, and browser memory limits are implementation or hardware details."
  },
  {
    "id": 2,
    "section": 1,
    "topic": "Internet Standards",
    "question": "Which body develops core Internet protocol specifications published as RFC documents?",
    "options": [
      "ICANN Regional Registry Board",
      "IETF",
      "World Wide Web Consortium (W3C)",
      "IEEE 802 Working Group"
    ],
    "answer": 1,
    "explanation": "The Internet Engineering Task Force (IETF) develops Internet standards like TCP, IP, HTTP, and DNS and publishes them as RFCs. IEEE standardizes LAN/WLAN protocols (Ethernet, Wi-Fi), ICANN manages IP/DNS allocation, and W3C develops web markup standards."
  },
  {
    "id": 3,
    "section": 1,
    "topic": "Access Networks",
    "question": "How does a residential DSL access link differ from a Hybrid Fiber-Coax (cable) access link?",
    "options": [
      "Cable separates voice and data at the home using a DSL access multiplexer",
      "DSL gives each home a dedicated line to the central office DSLAM",
      "DSL shares one upstream broadcast channel among all homes in the neighborhood",
      "Cable provides each home a dedicated twisted-pair copper wire to the headend"
    ],
    "answer": 1,
    "explanation": "DSL provides a dedicated telephone line from each home to the central office DSLAM. In contrast, cable (HFC) connects multiple homes to a shared coaxial/fiber medium terminating at the headend CMTS."
  },
  {
    "id": 4,
    "section": 1,
    "topic": "Home Networks",
    "question": "A Wi-Fi laptop sends a packet out to an external web server. Which device order does the packet follow leaving the home?",
    "options": [
      "Laptop -> Access Point -> Router/NAT -> Modem -> ISP",
      "Laptop -> Modem -> Router/NAT -> Access Point -> ISP",
      "Laptop -> Router/NAT -> Access Point -> Switch -> ISP",
      "Laptop -> Access Point -> Modem -> Router/NAT -> ISP"
    ],
    "answer": 0,
    "explanation": "A wireless device transmits 802.11 frames to the Wireless Access Point, which passes packets to the home router (routing/NAT/firewall), then through the cable or DSL modem onto the ISP access line."
  },
  {
    "id": 5,
    "section": 1,
    "topic": "Physical Media",
    "question": "Which advantage most distinguishes fiber-optic cable from copper twisted-pair cable on backbone links?",
    "options": [
      "Elimination of all propagation delay over trans-oceanic distances",
      "Built-in link-layer retransmission performed automatically inside glass",
      "Ability to propagate signals faster than the speed of light in vacuum",
      "Immunity to electromagnetic interference and very low error rates"
    ],
    "answer": 3,
    "explanation": "Fiber carries light pulses through glass, providing very high bit rates, low attenuation/error rates, and immunity to electromagnetic noise. Light in glass still travels around 2 x 10^8 m/s, so propagation delay still exists."
  },
  {
    "id": 6,
    "section": 1,
    "topic": "Store-and-Forward",
    "question": "A 6 Mbit packet travels from Source to Destination through one store-and-forward router. Both links run at 2 Mbps, with negligible propagation, processing, and queueing delay. What is the end-to-end delay?",
    "options": [
      "9 seconds",
      "3 seconds",
      "6 seconds",
      "12 seconds"
    ],
    "answer": 2,
    "explanation": "Each hop has transmission delay L/R = 6 Mbits / 2 Mbps = 3 s. Because the router uses store-and-forward, it must receive the entire packet before starting transmission on the second link: 2 * 3 s = 6 seconds."
  },
  {
    "id": 7,
    "section": 1,
    "topic": "Transmission vs Propagation",
    "question": "If you double a link's bandwidth R while keeping packet size L and cable length d unchanged, what happens to transmission delay and propagation delay?",
    "options": [
      "Transmission delay stays unchanged; propagation delay halves",
      "Transmission delay doubles while propagation delay drops to zero",
      "Transmission delay halves; propagation delay stays unchanged",
      "Both transmission delay and propagation delay are cut in half"
    ],
    "answer": 2,
    "explanation": "Transmission delay is d_trans = L/R, so doubling R cuts it in half. Propagation delay is d_prop = d/s, which depends only on physical distance and signal speed in the medium, not on R."
  },
  {
    "id": 8,
    "section": 1,
    "topic": "Multi-Hop Delay Calculation",
    "question": "A 1,000-byte packet travels across 3 identical links separated by 2 switches. Each link is 2,000 km long (speed 2 x 10^8 m/s) with rate 8 Mbps. Each switch adds 2 ms processing delay and queueing delay is 0. What is the total delay?",
    "options": [
      "41 ms",
      "33 ms",
      "15 ms",
      "37 ms"
    ],
    "answer": 3,
    "explanation": "L = 1,000 bytes = 8,000 bits, so d_trans = 8,000 / 8,000,000 = 1 ms per link. d_prop = 2,000,000 / (2 x 10^8) = 10 ms per link. Across 3 links and 2 switches: 3(1) + 3(10) + 2(2) = 3 + 30 + 4 = 37 ms."
  },
  {
    "id": 9,
    "section": 1,
    "topic": "Caravan Analogy",
    "question": "Six cars pass through a toll booth taking 10 seconds per car, then drive 50 km at 100 km/hr to a second toll booth. How long until all six cars are lined up before the second booth?",
    "options": [
      "36 minutes",
      "30 minutes",
      "61 minutes",
      "31 minutes"
    ],
    "answer": 3,
    "explanation": "Pushing 6 cars through the first booth takes 6 * 10 s = 60 s = 1 minute (transmission delay). Driving 50 km at 100 km/hr takes 0.5 hr = 30 minutes (propagation delay). Total = 1 + 30 = 31 minutes."
  },
  {
    "id": 10,
    "section": 1,
    "topic": "Forwarding vs Routing",
    "question": "Which statement correctly contrasts forwarding and routing at Internet routers?",
    "options": [
      "Forwarding operates once per minute in software; routing operates once per packet in hardware",
      "Forwarding computes end-to-end paths globally; routing moves a packet across ports",
      "Forwarding runs only on wireless access points; routing runs only on end-host sockets",
      "Forwarding moves a packet to a local output link; routing computes end-to-end paths"
    ],
    "answer": 3,
    "explanation": "Forwarding (data plane) is the local per-router action of moving an arriving packet from input port to output port via the forwarding table. Routing (control plane) is the network-wide process that computes those tables."
  },
  {
    "id": 11,
    "section": 1,
    "topic": "Protocol Stack & Encapsulation",
    "question": "In the 5-layer Internet stack, what are the standard PDU names at the Transport, Network, and Link layers, in that order?",
    "options": [
      "Message, packet, cell",
      "Datagram, segment, frame",
      "Segment, datagram, frame",
      "Frame, datagram, segment"
    ],
    "answer": 2,
    "explanation": "Application messages are encapsulated into Transport segments, which go inside Network datagrams, which go inside Link frames."
  },
  {
    "id": 12,
    "section": 1,
    "topic": "Network Threats",
    "question": "How does a worm differ from a virus?",
    "options": [
      "A worm self-executes and spreads without user action; a virus needs user execution",
      "A worm cannot join hosts to a botnet; a virus automatically recruits every host",
      "A worm only steals passwords via sniffing; a virus only launches DDoS traffic floods",
      "A worm spreads exclusively through email attachments; a virus spreads via IP spoofing"
    ],
    "answer": 0,
    "explanation": "Both are self-replicating malware, but a virus requires a user to execute an infected object (e.g., an attachment), whereas a worm passively enters a vulnerable host and executes itself automatically."
  },
  {
    "id": 13,
    "section": 2,
    "topic": "Process Addressing",
    "question": "Which pair of values uniquely addresses a receiving application process on an Internet host?",
    "options": [
      "Host MAC address and IP subnet mask",
      "Host IP address and port number",
      "IPv4 TTL value and TCP sequence number",
      "Domain name and router gateway address"
    ],
    "answer": 1,
    "explanation": "Because many network processes can run on the same host, the IP address identifies the host interface while the port number (e.g., 80 for HTTP, 25 for SMTP) identifies the specific receiving process."
  },
  {
    "id": 14,
    "section": 2,
    "topic": "Transport Service Models",
    "question": "Which guarantee is NOT provided by vanilla TCP?",
    "options": [
      "Network congestion control via cwnd",
      "Reliable in-order byte-stream delivery",
      "Receiver-driven flow control via rwnd",
      "Minimum throughput and delay bounds"
    ],
    "answer": 3,
    "explanation": "TCP provides connection setup, reliability, flow control, and congestion control, but it offers no timing/delay guarantees, no minimum bandwidth guarantees, and no built-in encryption."
  },
  {
    "id": 15,
    "section": 2,
    "topic": "TLS Placement",
    "question": "At which layer of the Internet stack is TLS (Transport Layer Security) actually implemented?",
    "options": [
      "Network layer (inside the IPv4 header options)",
      "Application layer (libraries running above TCP)",
      "Link layer (inside the Ethernet adapter firmware)",
      "Physical layer (during copper signal modulation)"
    ],
    "answer": 1,
    "explanation": "Despite its name, TLS is implemented in the application layer: applications use TLS libraries to encrypt/authenticate data and pass protected records down to standard TCP sockets."
  },
  {
    "id": 16,
    "section": 2,
    "topic": "Persistent vs Non-Persistent HTTP",
    "question": "Why does persistent HTTP outperform non-persistent HTTP when downloading a webpage with 12 embedded images from the same host?",
    "options": [
      "It transfers multiple objects over a single TCP connection",
      "It bypasses DNS lookup by embedding IP addresses inside HTML tags",
      "It switches from TCP to connectionless UDP for all image objects",
      "It forces intermediate routers to cache every image permanently"
    ],
    "answer": 0,
    "explanation": "Non-persistent HTTP opens and closes a separate TCP connection for every object. Persistent HTTP reuses one open TCP connection for multiple objects, saving repeated TCP handshake RTTs and connection overhead."
  },
  {
    "id": 17,
    "section": 2,
    "topic": "HTTP Methods",
    "question": "Which HTTP method asks a server to return only the response headers—without the object body—for a given URL?",
    "options": [
      "PUT",
      "POST",
      "GET",
      "HEAD"
    ],
    "answer": 3,
    "explanation": "HEAD returns the exact headers a GET request would produce, omitting the entity body (useful for debugging or checking metadata). POST submits form input in the body, PUT uploads/replaces a resource, and GET fetches the resource."
  },
  {
    "id": 18,
    "section": 2,
    "topic": "HTTP Status Codes",
    "question": "Which HTTP status code informs a browser that a requested page has moved permanently to a URL given in the `Location` header?",
    "options": [
      "301 Moved Permanently",
      "200 OK",
      "400 Bad Request",
      "404 Not Found"
    ],
    "answer": 0,
    "explanation": "301 Moved Permanently redirects the client to the new URL in the Location header. 200 means success, 400 indicates a malformed request, and 404 means the document was not found."
  },
  {
    "id": 19,
    "section": 2,
    "topic": "HTTP Basic Auth & Wireshark",
    "question": "A user logs into a plain HTTP (port 80) site protected by HTTP Basic Authentication. What can a passive Wireshark capture reveal?",
    "options": [
      "The username and password exposed in the `Authorization` header",
      "Only an AES-encrypted ciphertext block that cannot be decoded",
      "Nothing, because TCP encrypts all HTTP request headers by default",
      "A SHA-256 salted digest with no recoverable password characters"
    ],
    "answer": 0,
    "explanation": "Plain HTTP has zero encryption, and HTTP Basic Auth merely Base64-encodes `username:password` in the `Authorization` header, which Wireshark displays in cleartext. HTTPS (HTTP over TLS) is needed to protect credentials."
  },
  {
    "id": 20,
    "section": 2,
    "topic": "HTTP Cookies",
    "question": "Since HTTP itself is stateless, how do cookies allow a website to recognize a returning user across separate visits?",
    "options": [
      "Local DNS resolver caches the user's shopping cart inside a TXT resource record",
      "Server sends `Set-Cookie`, browser stores it and attaches `Cookie` on later requests",
      "Browser writes the user's session ID into the IPv4 header options on every datagram",
      "Server keeps the original TCP connection open permanently for weeks between visits"
    ],
    "answer": 1,
    "explanation": "Cookies combine four elements: a `Set-Cookie` response header, a browser-managed cookie file, a `Cookie` header sent in subsequent requests, and a server-side backend database mapping the cookie ID to user state."
  },
  {
    "id": 21,
    "section": 2,
    "topic": "Email Protocols",
    "question": "Which pair of protocols correctly matches sending mail between mail servers versus retrieving mail from a server to a user agent?",
    "options": [
      "HTTP for server-to-server push; DNS MX for user retrieval",
      "IMAP for server-to-server push; SMTP for user retrieval",
      "UDP for server-to-server push; FTP for user retrieval",
      "SMTP for server-to-server push; IMAP for user retrieval"
    ],
    "answer": 3,
    "explanation": "SMTP (TCP port 25) is a push protocol used to submit mail and transfer it between mail servers. Because SMTP cannot pull mail from a mailbox, a mail access protocol such as IMAP (or webmail over HTTP) retrieves messages."
  },
  {
    "id": 22,
    "section": 2,
    "topic": "DNS Resource Records",
    "question": "Which DNS record type maps an alias hostname (like `www.corp.example`) to its canonical hostname?",
    "options": [
      "MX",
      "CNAME",
      "A",
      "NS"
    ],
    "answer": 1,
    "explanation": "CNAME maps an alias to its canonical (real) name. A maps hostname to IPv4 address, NS identifies an authoritative name server, and MX identifies the mail server hostname."
  },
  {
    "id": 23,
    "section": 2,
    "topic": "Iterative vs Recursive DNS",
    "question": "In standard Internet DNS resolution, why do root and TLD servers usually handle **iterative** queries rather than **recursive** queries?",
    "options": [
      "Recursive queries are forbidden over UDP and require TLS handshakes first",
      "Iterative referrals avoid overloading upper-tier servers with recursion state",
      "Iterative queries bypass the local ISP DNS resolver on every web request",
      "Root servers already hold every organization's IP address in local memory"
    ],
    "answer": 1,
    "explanation": "A recursive query forces the contacted server to resolve the entire name itself. Typically a host sends a recursive query to its local DNS server, which then issues iterative queries to Root -> TLD -> Authoritative servers so upper-tier servers stay lightweight."
  },
  {
    "id": 24,
    "section": 2,
    "topic": "DNS Wireshark & nslookup",
    "question": "When a browser performs a typical DNS lookup captured in Wireshark, which transport protocol and ports appear in the query packet?",
    "options": [
      "TCP from source port 53 to destination port 80",
      "ICMP Echo Request from source port 0 to destination port 53",
      "UDP from a random ephemeral source port to destination port 53",
      "UDP from source port 53 to destination port 53"
    ],
    "answer": 2,
    "explanation": "Standard DNS queries travel over UDP to destination port 53 using a randomly selected ephemeral client source port. If answered by a local caching resolver, `nslookup` marks the reply as non-authoritative."
  },
  {
    "id": 25,
    "section": 3,
    "topic": "File Distribution Math",
    "question": "A server (`u_s = 10 Mbps`) distributes a `100 Mbit` file to `N = 10` peers. Each peer has download rate `d_i = 5 Mbps` and upload rate `u_i = 1 Mbps`. What is the minimum distribution time for Client-Server vs P2P?",
    "options": [
      "Client-Server: 100 s; P2P: 20 s",
      "Client-Server: 20 s; P2P: 10 s",
      "Client-Server: 50 s; P2P: 25 s",
      "Client-Server: 100 s; P2P: 50 s"
    ],
    "answer": 3,
    "explanation": "Client-Server: max(N*F/u_s, F/d_min) = max(10*100/10, 100/5) = max(100, 20) = 100 s. P2P: max(F/u_s, F/d_min, N*F/(u_s + sum(u_i))) = max(10, 20, 1000 / (10 + 10)) = max(10, 20, 50) = 50 s."
  },
  {
    "id": 26,
    "section": 3,
    "topic": "P2P Self-Scalability",
    "question": "What makes P2P file distribution 'self-scaling' as more peers join to download a file?",
    "options": [
      "Trackers compress the file proportionally to the number of active peers",
      "Each new peer adds upload capacity alongside its download demand",
      "The origin server automatically doubles its link speed for each peer",
      "Peers stop downloading once half the torrent finishes receiving chunks"
    ],
    "answer": 1,
    "explanation": "Unlike client-server where total time grows linearly as `N*F/u_s`, every P2P peer redistributes chunks it receives, so aggregate upload capacity (`u_s + sum(u_i)`) grows alongside `N`."
  },
  {
    "id": 27,
    "section": 3,
    "topic": "BitTorrent Chunk Policy",
    "question": "In BitTorrent, what does a peer obtain from the tracker, and which missing 256 KB chunks does it request first?",
    "options": [
      "A DHCP lease for the swarm; requests most common chunks first",
      "Only the top four uploaders; requests largest chunks first",
      "The complete encrypted file; requests sequential chunks first",
      "A list of participating peers; requests rarest chunks first"
    ],
    "answer": 3,
    "explanation": "The tracker only tracks active peers in the torrent (it does not host file chunks). After querying neighbors' chunk bitmaps, a peer requests the rarest chunks first to equalize chunk availability quickly."
  },
  {
    "id": 28,
    "section": 3,
    "topic": "BitTorrent Tit-for-Tat",
    "question": "Why does a BitTorrent peer 'optimistically unchoke' a random neighbor every 30 seconds in addition to serving its top 4 uploaders?",
    "options": [
      "To force choked peers to disconnect permanently from the tracker server",
      "To bypass TCP congestion control whenever packet loss occurs on the link",
      "To verify that the tracker still holds an authoritative DNS record",
      "To let new peers acquire initial chunks and discover better trading partners"
    ],
    "answer": 3,
    "explanation": "A peer uploads to the top 4 peers sending it chunks fastest (recomputed every 10 s). Optimistically unchoking one random peer every 30 s lets newcomers bootstrap chunks and potentially reciprocate into the top 4."
  },
  {
    "id": 29,
    "section": 3,
    "topic": "Video Compression",
    "question": "How does temporal video coding differ from spatial video coding?",
    "options": [
      "Temporal applies only to constant-bit-rate streams; spatial applies only to audio",
      "Temporal removes redundancy inside one image; spatial encodes cross-frame changes",
      "Temporal buffers packets at the client player; spatial selects the CDN edge node",
      "Temporal encodes frame-to-frame changes; spatial compresses within one frame"
    ],
    "answer": 3,
    "explanation": "Spatial coding compresses redundancy inside one image (e.g., runs of identical pixels), whereas temporal coding compresses across consecutive frames by sending only what changed from frame `i` to `i+1`."
  },
  {
    "id": 30,
    "section": 3,
    "topic": "Playout Buffering",
    "question": "What primary network impairment does client-side video playout buffering compensate for?",
    "options": [
      "Static DNS hostname resolution failures",
      "Duplicate MAC addresses on the home Ethernet switch",
      "Variable end-to-end network delay (jitter)",
      "Expired X.509 certificates on the streaming origin"
    ],
    "answer": 2,
    "explanation": "Continuous video playback must render frames at the original recording rate. Initial playout delay and a client buffer absorb fluctuations in packet arrival times (jitter) so playback doesn't stall."
  },
  {
    "id": 31,
    "section": 3,
    "topic": "DASH Streaming",
    "question": "In DASH (Dynamic, Adaptive Streaming over HTTP), which side chooses the bitrate and timing for each video chunk request?",
    "options": [
      "Core ISP routers, rewriting the manifest based on OSPF cost",
      "The client, using the manifest file and measured bandwidth",
      "The origin server, pushing chunks over raw UDP sockets",
      "The local DNS resolver, picking a bitrate per A-record lookup"
    ],
    "answer": 1,
    "explanation": "DASH puts adaptation intelligence at the client: the server provides chunks encoded at multiple bitrates plus a manifest file of URLs, and the client monitors bandwidth to pick when, where, and what bitrate to fetch next."
  },
  {
    "id": 32,
    "section": 3,
    "topic": "CDN Placement & DNS",
    "question": "How does a CDN 'Enter Deep' deployment differ from a 'Bring Home' deployment?",
    "options": [
      "'Enter Deep' uses BGP exclusively; 'Bring Home' replaces HTTP with BitTorrent peer swarms",
      "'Enter Deep' uses one mega-server at the origin; 'Bring Home' caches video on user laptops",
      "'Enter Deep' disables DNS CNAME redirection; 'Bring Home' assigns static IPs per viewer",
      "'Enter Deep' puts small clusters inside ISPs; 'Bring Home' puts large clusters at IXPs"
    ],
    "answer": 3,
    "explanation": "'Enter Deep' deploys thousands of small clusters inside access networks close to users, while 'Bring Home' deploys fewer, larger clusters at IXPs near access ISPs to simplify maintenance."
  },
  {
    "id": 33,
    "section": 3,
    "topic": "UDP vs TCP Sockets",
    "question": "In Python socket programming, which argument creates a UDP datagram socket versus a TCP byte-stream socket?",
    "options": [
      "UDP: `SOCK_RAW`; TCP: `SOCK_PACKET`",
      "UDP: `SOCK_STREAM`; TCP: `SOCK_DGRAM`",
      "UDP: `AF_INET`; TCP: `AF_INET6`",
      "UDP: `SOCK_DGRAM`; TCP: `SOCK_STREAM`"
    ],
    "answer": 3,
    "explanation": "`AF_INET` selects IPv4 for both; `SOCK_DGRAM` creates a connectionless UDP socket (`sendto`/`recvfrom`), whereas `SOCK_STREAM` creates a connection-oriented TCP socket (`connect`/`send`/`recv`)."
  },
  {
    "id": 34,
    "section": 3,
    "topic": "TCP Server Socket Lifecycle",
    "question": "What is the proper sequence of Python socket calls for a TCP server preparing to handle incoming clients?",
    "options": [
      "`socket()` -> `bind()` -> `listen()` -> `accept()`",
      "`socket()` -> `connect()` -> `bind()` -> `accept()`",
      "`bind()` -> `socket()` -> `recvfrom()` -> `listen()`",
      "`socket()` -> `listen()` -> `accept()` -> `bind()`"
    ],
    "answer": 0,
    "explanation": "A TCP server creates its welcoming socket (`socket()`), attaches it to an IP/port (`bind()`), queues incoming connection requests (`listen()`), and blocks until a client completes the handshake (`accept()`)."
  },
  {
    "id": 35,
    "section": 3,
    "topic": "Welcoming vs Connection Socket",
    "question": "After `conn, addr = serverSocket.accept()` returns, why must a TCP server close `conn` rather than `serverSocket` when that client leaves?",
    "options": [
      "`serverSocket` must remain open to accept future clients",
      "Closing `serverSocket` only closes the UDP datagram queue",
      "`conn` is automatically reused for every future incoming client",
      "`serverSocket` belongs to the remote client process"
    ],
    "answer": 0,
    "explanation": "`serverSocket` is the welcoming socket listening for new connections, while `conn` is the dedicated socket for that single client's 4-tuple. Closing `conn` ends just that session while keeping the server listening."
  },
  {
    "id": 36,
    "section": 3,
    "topic": "Concurrent TCP Chat Server",
    "question": "Why does a multi-client blocking TCP chat server assign a separate thread to each connected client?",
    "options": [
      "Because a single TCP port number cannot be shared by multiple connections otherwise",
      "So each client can connect peer-to-peer without routing messages through the server",
      "Because Python forbids calling `send()` more than once from the main thread",
      "So a blocking `recv()` on one client does not stall other clients or `accept()`"
    ],
    "answer": 3,
    "explanation": "A blocking `recv()` pauses its thread until data arrives. Giving each accepted client socket its own thread allows concurrent message relaying while the main thread continues accepting new clients. When a client disconnects cleanly, `recv()` returns `b''` so the server cleans up and closes `conn`."
  },
  {
    "id": 37,
    "section": 4,
    "topic": "Transport vs Network Layer",
    "question": "What distinguishes the logical communication provided by the Transport layer from that of the Network layer?",
    "options": [
      "Transport uses 48-bit MAC labels; Network uses 16-bit port numbers",
      "Transport connects processes across hosts; Network connects hosts",
      "Transport operates inside switches; Network operates inside browsers",
      "Transport connects routers across ISPs; Network connects processes"
    ],
    "answer": 1,
    "explanation": "The Network layer (IP) delivers datagrams between hosts, while the Transport layer (TCP/UDP) extends host-to-host delivery into process-to-process communication on end systems."
  },
  {
    "id": 38,
    "section": 4,
    "topic": "UDP vs TCP Demultiplexing",
    "question": "How does a server's OS demultiplex incoming UDP segments versus incoming TCP segments?",
    "options": [
      "Both UDP and TCP use only the source IP and source port number",
      "UDP uses destination port (and IP); TCP uses the full 4-tuple",
      "Both UDP and TCP demultiplex strictly by Ethernet destination MAC",
      "UDP uses the full 4-tuple; TCP uses destination port number only"
    ],
    "answer": 1,
    "explanation": "A UDP socket is identified by `(dest IP, dest port)` so segments from different clients to port 53 hit the same socket. A TCP socket is identified by the 4-tuple `(src IP, src port, dst IP, dst port)`."
  },
  {
    "id": 39,
    "section": 4,
    "topic": "UDP Header & Checksum",
    "question": "Which four fields make up the entire 8-byte UDP header?",
    "options": [
      "Source port, destination port, TTL, checksum",
      "Source IP, destination IP, length, checksum",
      "Source port, destination port, sequence number, window",
      "Source port, destination port, length, checksum"
    ],
    "answer": 3,
    "explanation": "UDP has a minimal 8-byte header consisting of four 16-bit fields: source port, destination port, segment length (header + data), and 1's-complement checksum. A matching checksum detects no error, though rare compensating bit flips can still escape detection."
  },
  {
    "id": 40,
    "section": 4,
    "topic": "Why UDP Exists",
    "question": "Which combination explains why real-time voice apps and DNS often prefer UDP over TCP?",
    "options": [
      "Zero bit-error probability and dynamic slow-start bandwidth probing",
      "Strict hardware priority in routers and automatic packet retransmission",
      "Guaranteed in-order delivery, larger receive windows, and built-in TLS",
      "Zero handshake RTT, small 8-byte header, and no congestion throttling"
    ],
    "answer": 3,
    "explanation": "UDP is connectionless (no 3-way handshake delay), stateless, uses an 8-byte header instead of 20+ bytes, and applies no congestion control—letting delay-sensitive or single-query apps send immediately."
  },
  {
    "id": 41,
    "section": 4,
    "topic": "TCP Sequence Numbers",
    "question": "Host A sends a TCP segment with `Seq = 1000` carrying `200` bytes of payload. Assuming no other bytes are sent first, what sequence number appears in Host A's next data segment?",
    "options": [
      "1201",
      "1200",
      "1001",
      "1400"
    ],
    "answer": 1,
    "explanation": "TCP sequence numbers count bytes in the stream, not segments. Bytes `1000..1199` (200 bytes) are in this segment, so the next segment starts at `1000 + 200 = 1200`."
  },
  {
    "id": 42,
    "section": 4,
    "topic": "TCP Sequence & ACK Echo",
    "question": "Host A sends `Seq = 42, ACK = 80` with 1 byte (`'C'`). Host B immediately echoes `'C'` back in one segment. What `Seq` and `ACK` numbers does Host B send?",
    "options": [
      "`Seq = 80, ACK = 42`",
      "`Seq = 81, ACK = 42`",
      "`Seq = 80, ACK = 43`",
      "`Seq = 43, ACK = 81`"
    ],
    "answer": 2,
    "explanation": "A's `ACK = 80` tells B the next expected byte from B is `80` (`Seq = 80`). Having received byte `42` from A, B expects byte `42 + 1 = 43` next (`ACK = 43`)."
  },
  {
    "id": 43,
    "section": 4,
    "topic": "TCP Cumulative ACKs",
    "question": "Host A sends Seg 1 (`Seq=100`, 50 B) and Seg 2 (`Seq=150`, 50 B). Both reach Host B, `ACK=150` is lost, and `ACK=200` arrives at Host A before any timeout. What does Host A do?",
    "options": [
      "Immediately retransmits Seg 1 because `ACK=150` never arrived",
      "Resets the TCP connection with RST due to an out-of-order ACK",
      "Retransmits both Seg 1 and Seg 2 and halves `ssthresh`",
      "Treats both segments as acknowledged without retransmitting Seg 1"
    ],
    "answer": 3,
    "explanation": "TCP ACKs are cumulative: receiving `ACK=200` confirms that all bytes strictly below 200 arrived intact, covering for the earlier lost `ACK=150`."
  },
  {
    "id": 44,
    "section": 4,
    "topic": "TCP RTT Estimation",
    "question": "A TCP sender has `EstimatedRTT = 40 ms` and `DevRTT = 4 ms`, then measures `SampleRTT = 72 ms`. With `alpha = 1/8` and `beta = 1/4`, what are the new `EstimatedRTT`, `DevRTT`, and `TimeoutInterval`?",
    "options": [
      "`EstimatedRTT = 48 ms`, `DevRTT = 10 ms`, `Timeout = 88 ms`",
      "`EstimatedRTT = 44 ms`, `DevRTT = 10 ms`, `Timeout = 84 ms`",
      "`EstimatedRTT = 44 ms`, `DevRTT = 11 ms`, `Timeout = 88 ms`",
      "`EstimatedRTT = 56 ms`, `DevRTT = 8 ms`, `Timeout = 88 ms`"
    ],
    "answer": 1,
    "explanation": "`EstimatedRTT = 40 + (1/8)(72 - 40) = 40 + 4 = 44 ms`. `DevRTT = (3/4)(4) + (1/4)|72 - 44| = 3 + 28/4 = 10 ms`. `TimeoutInterval = 44 + 4(10) = 84 ms`."
  },
  {
    "id": 45,
    "section": 4,
    "topic": "TCP Fast Retransmit",
    "question": "What receiver behavior enables TCP Fast Retransmit to resend a lost segment before the timeout expires?",
    "options": [
      "Holding back all ACKs for 500 ms whenever a sequence gap appears",
      "Advertising `rwnd = 0` until the missing segment is retransmitted",
      "Sending an immediate duplicate ACK for each out-of-order segment",
      "Sending an ICMP Source Quench message back to the sending host"
    ],
    "answer": 2,
    "explanation": "When a gap is detected, the TCP receiver immediately sends a duplicate ACK naming the missing byte. Receiving 3 duplicate ACKs triggers Fast Retransmit of the smallest unACKed segment without waiting for timeout."
  },
  {
    "id": 46,
    "section": 4,
    "topic": "Flow vs Congestion Control",
    "question": "Which pairing correctly distinguishes TCP flow control from TCP congestion control?",
    "options": [
      "Flow control runs inside UDP datagrams; congestion control runs inside IPv4 headers",
      "Flow control protects core routers (`cwnd`); congestion control protects the receiver (`rwnd`)",
      "Flow control protects the receiver buffer (`rwnd`); congestion control protects routers (`cwnd`)",
      "Flow control uses 3 duplicate ACKs; congestion control uses the 3-way SYN handshake"
    ],
    "answer": 2,
    "explanation": "Flow control prevents one fast sender from overflowing the receiving host's buffer via the receiver-advertised `rwnd`. Congestion control prevents too many senders from overflowing router buffers via the sender-maintained `cwnd`. In-flight bytes stay `<= min(cwnd, rwnd)`."
  },
  {
    "id": 47,
    "section": 4,
    "topic": "TCP 3-Way Handshake",
    "question": "In a TCP 3-way handshake, the client sends `SYN=1, Seq=200` and the server picks initial sequence number `500`. What values appear in the server's SYN-ACK?",
    "options": [
      "`SYN=1, ACK=0, Seq=500, ACKnum=201`",
      "`SYN=1, ACK=1, Seq=500, ACKnum=201`",
      "`SYN=1, ACK=1, Seq=501, ACKnum=200`",
      "`SYN=0, ACK=1, Seq=201, ACKnum=501`"
    ],
    "answer": 1,
    "explanation": "A SYN consumes 1 sequence number logically. The server replies with `SYN=1, ACK=1`, its own initial `Seq=500`, and `ACKnum = 200 + 1 = 201`. The client then sends `SYN=0, ACK=1, Seq=201, ACKnum=501`."
  },
  {
    "id": 48,
    "section": 4,
    "topic": "TCP Slow Start & Reno",
    "question": "A TCP Reno flow reaches `cwnd = 32 MSS` when a **timeout** occurs. What are `ssthresh` and `cwnd` right after the timeout, and what is `cwnd` 5 RTTs later (with no more loss)?",
    "options": [
      "`ssthresh = 16, cwnd = 1`; 5 RTTs later `cwnd = 32 MSS`",
      "`ssthresh = 16, cwnd = 16`; 5 RTTs later `cwnd = 21 MSS`",
      "`ssthresh = 16, cwnd = 1`; 5 RTTs later `cwnd = 17 MSS`",
      "`ssthresh = 32, cwnd = 1`; 5 RTTs later `cwnd = 16 MSS`"
    ],
    "answer": 2,
    "explanation": "On timeout, `ssthresh = cwnd/2 = 16` and `cwnd = 1`. Slow Start doubles `cwnd` each RTT: RTT1 -> 2, RTT2 -> 4, RTT3 -> 8, RTT4 -> 16 (`== ssthresh`), switching to Congestion Avoidance (+1 MSS/RTT), so RTT5 -> `17 MSS`. (By contrast, 3 duplicate ACKs in Reno halve `cwnd` to 16 instead of resetting to 1.)"
  },
  {
    "id": 49,
    "section": 5,
    "topic": "Data Plane vs Control Plane",
    "question": "How do a router's data plane and control plane differ in timescale and implementation?",
    "options": [
      "Both planes execute strictly on end hosts rather than inside network routers",
      "Both planes execute strictly in hardware on a nanosecond per-packet timescale",
      "Data plane forwards packets in hardware (ns); control plane computes routes in software (ms)",
      "Data plane computes routes in software (ms); control plane forwards packets in hardware (ns)"
    ],
    "answer": 2,
    "explanation": "The data plane performs per-packet lookup and switching in specialized hardware (nanoseconds), while the control plane runs routing/management protocols in software (milliseconds) to populate forwarding tables."
  },
  {
    "id": 50,
    "section": 5,
    "topic": "Router Switching Fabrics",
    "question": "Which router switching fabric allows multiple packets to transfer simultaneously between non-conflicting input and output ports?",
    "options": [
      "Single-queue FIFO input buffer",
      "Crossbar interconnection network",
      "CPU-controlled main memory copy",
      "Single shared system bus"
    ],
    "answer": 1,
    "explanation": "Memory switching bottlenecks on CPU/memory bandwidth, and a shared bus moves only one packet at a time. A crossbar provides parallel paths so non-conflicting input-output pairs switch concurrently."
  },
  {
    "id": 51,
    "section": 5,
    "topic": "Longest-Prefix Matching",
    "question": "A router has prefix rules:\n- `11001000 00010111 00010*** ********` -> If 0\n- `11001000 00010111 00011000 ********` -> If 1\n- `11001000 00010111 00011*** ********` -> If 2\n- otherwise -> If 3\nWhere does `11001000 00010111 00011000 10110001` go?",
    "options": [
      "Interface 3",
      "Interface 2",
      "Interface 1",
      "Interface 0"
    ],
    "answer": 2,
    "explanation": "The destination matches both Interface 2 (21-bit prefix) and Interface 1 (24-bit prefix). Longest-prefix matching always selects the most specific match: Interface 1."
  },
  {
    "id": 52,
    "section": 5,
    "topic": "Binary LPM Address Counts",
    "question": "An 8-bit address router uses longest-prefix matching:\n- `00` -> If 0\n- `010` -> If 1\n- `01` -> If 2\n- `101` -> If 1\n- `1` -> If 3\nHow many addresses go to Interface 1 and Interface 2?",
    "options": [
      "If 1: 64; If 2: 32",
      "If 1: 96; If 2: 32",
      "If 1: 32; If 2: 64",
      "If 1: 64; If 2: 64"
    ],
    "answer": 0,
    "explanation": "`010` (`2^5 = 32`) plus `101` (`2^5 = 32`) gives Interface 1 `64` addresses. Prefix `01` spans 64 addresses (`010xxxxx` and `011xxxxx`), but `010xxxxx` matches the longer `010` rule, leaving `32` addresses (`011xxxxx`) for Interface 2."
  },
  {
    "id": 53,
    "section": 5,
    "topic": "IPv4 Header Fields",
    "question": "In Wireshark, an IPv4 `ping` request shows `Header Length = 20 bytes` and `Total Length = 84 bytes`. What are the payload length and IPv4 upper-layer protocol?",
    "options": [
      "64 bytes; ICMP",
      "44 bytes; ARP",
      "84 bytes; UDP",
      "104 bytes; TCP"
    ],
    "answer": 0,
    "explanation": "`Payload Length = Total Length - Header Length = 84 - 20 = 64 bytes`. Because `ping` uses ICMP Echo Requests inside IPv4 datagrams, the IPv4 Protocol field is ICMP (and the Version field is 4)."
  },
  {
    "id": 54,
    "section": 5,
    "topic": "IPv4 TTL Field",
    "question": "What happens to the IPv4 Time-to-Live (TTL) field as a datagram crosses each intermediate router?",
    "options": [
      "Decremented by 1; dropped if it reaches 0",
      "Incremented by 1; dropped if it reaches 255",
      "Reset to 64 whenever NAT rewrites the IP",
      "Unchanged until it reaches the final host"
    ],
    "answer": 0,
    "explanation": "Each router decrements TTL by 1 and discards the datagram (typically returning ICMP TTL Expired) if TTL hits 0, preventing packets from circulating forever in routing loops."
  },
  {
    "id": 55,
    "section": 5,
    "topic": "IPv4 Fragmentation Math",
    "question": "A 1,000-byte IPv4 datagram (20 B header + 980 B payload) crosses a link with MTU = 500 bytes (480 B max payload per fragment). What are Total Length, Offset (in 8-byte units), and MF flag of the **third (final)** fragment?",
    "options": [
      "Length = 40 B, Offset = 120, MF = 0",
      "Length = 60 B, Offset = 60, MF = 0",
      "Length = 20 B, Offset = 120, MF = 0",
      "Length = 40 B, Offset = 960, MF = 1"
    ],
    "answer": 0,
    "explanation": "Fragments 1 and 2 carry `480 + 480 = 960` payload bytes. Fragment 3 carries `980 - 960 = 20` payload bytes + 20 B header = `40 bytes` Total Length, offset `960 / 8 = 120`, and `MF = 0` (last fragment). Reassembly happens only at the final destination."
  },
  {
    "id": 56,
    "section": 5,
    "topic": "CIDR Subnet Capacity",
    "question": "How many total IPv4 addresses are in a `/27` block, and what is its subnet mask?",
    "options": [
      "32 addresses; `255.255.255.224`",
      "64 addresses; `255.255.255.192`",
      "16 addresses; `255.255.255.240`",
      "128 addresses; `255.255.255.128`"
    ],
    "answer": 0,
    "explanation": "A `/27` prefix leaves `32 - 27 = 5` host bits -> `2^5 = 32` addresses. The first 3 bits of the last octet are `11100000` = `128 + 64 + 32 = 224`, giving mask `255.255.255.224`."
  },
  {
    "id": 57,
    "section": 5,
    "topic": "VLSM Subnet Allocation",
    "question": "From `198.51.100.0/24`, allocate non-overlapping subnets for A (>=100 addresses), B (>=50), and C (>=20):",
    "options": [
      "A: `.0/24`, B: `.128/25`, C: `.192/26`",
      "A: `.0/25`, B: `.128/26`, C: `.192/27`",
      "A: `.0/26`, B: `.64/26`, C: `.128/28`",
      "A: `.0/25`, B: `.64/26`, C: `.192/27`"
    ],
    "answer": 1,
    "explanation": "A needs >=100 -> `/25` (128 addrs, `0..127`). B needs >=50 -> `/26` (64 addrs, `128..191`). C needs >=20 -> `/27` (32 addrs, `192..223`). All three are aligned and non-overlapping."
  },
  {
    "id": 58,
    "section": 5,
    "topic": "DHCP Sequence & Parameters",
    "question": "What is the 4-step DHCP message sequence, and what does DHCP provide besides the host's IP address?",
    "options": [
      "ARP -> Offer -> Request -> ACK; public WAN IP, NAT table, and OSPF area",
      "Discover -> Request -> Offer -> ACK; TCP port 80, HTTP cookie, and MTU",
      "Discover -> Offer -> Request -> ACK; subnet mask, gateway IP, and DNS IP",
      "Request -> Offer -> Discover -> ACK; MAC address, root CA, and BGP table"
    ],
    "answer": 2,
    "explanation": "DHCP follows DORA (Discover, Offer, Request, ACK over UDP ports 68/67) and gives plug-and-play host configuration: leased IP, subnet mask, first-hop router (gateway) IP, and local DNS server IP."
  },
  {
    "id": 59,
    "section": 5,
    "topic": "NAT Translation",
    "question": "A NAT router maps LAN host `10.0.0.2:4100` to WAN `198.51.100.7:5501` when contacting a web server. When the server's reply reaches the NAT router, how is its destination rewritten?",
    "options": [
      "Left unchanged as `198.51.100.7:5501` for the LAN switch",
      "From `198.51.100.7:80` to broadcast `10.0.0.255:4100`",
      "From `198.51.100.7:5501` back to `10.0.0.2:4100`",
      "From `10.0.0.2:4100` out to `198.51.100.7:5501`"
    ],
    "answer": 2,
    "explanation": "NAT replaces `(LAN IP, LAN port)` with `(WAN IP, translated WAN port)` outbound and records the pair in its translation table. Inbound replies to `198.51.100.7:5501` are rewritten back to `10.0.0.2:4100`."
  },
  {
    "id": 60,
    "section": 5,
    "topic": "IPv6 Header Changes",
    "question": "Which fields/capabilities from IPv4 were removed from the fixed 40-byte IPv6 base header to speed router processing?",
    "options": [
      "Header checksum, router fragmentation, and base header options",
      "Source address, destination address, and upper-layer next-header",
      "Hop limit, version number, and payload length indicator",
      "Flow label, priority class, and 128-bit interface identifiers"
    ],
    "answer": 0,
    "explanation": "IPv6 uses a fixed 40-byte header with 128-bit addresses and drops the IP header checksum, in-network router fragmentation, and variable base-header options. TTL becomes Hop Limit and Protocol becomes Next Header."
  },
  {
    "id": 61,
    "section": 6,
    "topic": "Link-State vs Distance-Vector",
    "question": "What is the key informational difference between Link-State (LS) and Distance-Vector (DV) routing?",
    "options": [
      "LS nodes flood global topology and run Dijkstra; DV nodes exchange vectors only with neighbors",
      "LS requires a remote SDN controller; DV requires semi-permanent TCP sessions",
      "LS nodes exchange vectors only with neighbors; DV nodes flood the entire global topology",
      "LS operates only between competing ISPs; DV operates only inside Layer-2 switches"
    ],
    "answer": 0,
    "explanation": "Link-State protocols (like OSPF) broadcast link states so every router knows the full graph and runs Dijkstra's algorithm. Distance-Vector protocols (like RIP) are decentralized, exchanging distance vectors only with immediate neighbors via Bellman-Ford."
  },
  {
    "id": 62,
    "section": 6,
    "topic": "Dijkstra Execution",
    "question": "In an undirected graph with edges `a-b: 4`, `a-c: 2`, `b-c: 1`, `b-d: 5`, `c-d: 8`, `c-e: 10`, `d-e: 2`, `d-f: 6`, `e-f: 3`, running Dijkstra from `a` yields what shortest cost to `f` and addition order to `N'`?",
    "options": [
      "Cost = 14; order `a, c, b, d, f, e`",
      "Cost = 12; order `a, c, b, e, d, f`",
      "Cost = 13; order `a, c, b, d, e, f`",
      "Cost = 15; order `a, b, c, d, e, f`"
    ],
    "answer": 2,
    "explanation": "`a(0)` -> `c(2)` (relaxes `b` to `2+1=3`) -> `b(3)` (relaxes `d` to `3+5=8`) -> `d(8)` (relaxes `e` to `10`, `f` to `14`) -> `e(10)` (relaxes `f` to `10+3=13`) -> `f(13)`."
  },
  {
    "id": 63,
    "section": 6,
    "topic": "Dijkstra Forwarding Table",
    "question": "In that same graph (`a-b: 4`, `a-c: 2`, `b-c: 1`, `b-d: 5`, `c-d: 8`, `c-e: 10`, `d-e: 2`, `d-f: 6`, `e-f: 3`), which outgoing links from `a` appear in `a`'s forwarding table for destinations `b` and `e`?",
    "options": [
      "For `b`: `(a, c)`; for `e`: `(a, b)`",
      "For `b`: `(a, b)`; for `e`: `(a, c)`",
      "For `b`: `(a, c)`; for `e`: `(a, c)`",
      "For `b`: `(a, b)`; for `e`: `(a, b)`"
    ],
    "answer": 2,
    "explanation": "Since `a->c->b` costs `2 + 1 = 3` (less than direct `a->b` of 4), `b`'s shortest path starts on `(a, c)`. Similarly, `e`'s shortest path `a->c->b->d->e` (cost 10) also starts on `(a, c)`."
  },
  {
    "id": 64,
    "section": 6,
    "topic": "Bellman-Ford Calculation",
    "question": "Router `x` has neighbors `u` (`c(x,u)=3, D_u(z)=6`), `v` (`c(x,v)=5, D_v(z)=3`), and `w` (`c(x,w)=2, D_w(z)=9`). Using Bellman-Ford, what are `D_x(z)` and the next hop?",
    "options": [
      "`D_x(z) = 11`, next hop `w`",
      "`D_x(z) = 8`, next hop `v`",
      "`D_x(z) = 5`, next hop `v`",
      "`D_x(z) = 9`, next hop `u`"
    ],
    "answer": 1,
    "explanation": "Bellman-Ford takes `min{ c(x,u)+D_u(z), c(x,v)+D_v(z), c(x,w)+D_w(z) } = min{ 3+6, 5+3, 2+9 } = min{ 9, 8, 11 } = 8`, via neighbor `v`."
  },
  {
    "id": 65,
    "section": 6,
    "topic": "Autonomous Systems",
    "question": "What two core problems does grouping routers into Autonomous Systems (ASes) solve?",
    "options": [
      "Routing-table scalability and administrative autonomy",
      "Wireless hidden terminals and Ethernet frame collisions",
      "Packet-level encryption and NAT port translation",
      "IPv4 address exhaustion and TCP slow-start recovery"
    ],
    "answer": 0,
    "explanation": "Flat global routing wouldn't scale to billions of destinations, and each ISP/organization needs administrative autonomy to pick its own internal routing protocol and traffic policies."
  },
  {
    "id": 66,
    "section": 6,
    "topic": "Intra-AS Routing Protocols",
    "question": "Which classification correctly groups common intra-AS routing protocols?",
    "options": [
      "RIP and IS-IS are inter-AS; OSPF and BGP are intra-AS only",
      "OSPF and IS-IS are link-state; RIP and EIGRP are distance-vector",
      "OSPF and RIP are distance-vector; IS-IS and BGP are link-state",
      "EIGRP and OSPF are path-vector; RIP is an inter-AS protocol"
    ],
    "answer": 1,
    "explanation": "OSPF and IS-IS are link-state intra-AS protocols, while RIP and EIGRP are distance-vector intra-AS protocols. BGP is the inter-AS path-vector protocol."
  },
  {
    "id": 67,
    "section": 6,
    "topic": "OSPF & Hierarchy",
    "question": "In Hierarchical OSPF, what is the primary job of an Area Border Router (ABR)?",
    "options": [
      "Replace Dijkstra's algorithm with Bellman-Ford inside the backbone",
      "Summarize local area distances and advertise them to the backbone",
      "Run eBGP sessions directly with competing external ISPs",
      "Flood every local link-state packet unmodified into all other areas"
    ],
    "answer": 1,
    "explanation": "Hierarchical OSPF limits LSA flooding within each local area. Area Border Routers summarize local area reachability into the backbone, while boundary routers connect the AS to external ASes."
  },
  {
    "id": 68,
    "section": 6,
    "topic": "eBGP vs iBGP",
    "question": "How do eBGP and iBGP divide responsibilities in inter-domain routing?",
    "options": [
      "eBGP learns routes from neighboring ASes; iBGP distributes them inside the AS",
      "eBGP runs over UDP broadcasts; iBGP runs over raw Ethernet frames",
      "iBGP learns routes from neighboring ASes; eBGP distributes them inside the AS",
      "eBGP computes intra-AS shortest paths; iBGP replaces OSPF link weights"
    ],
    "answer": 0,
    "explanation": "Border gateways run eBGP over TCP with neighboring ASes to obtain external prefix reachability and run iBGP to propagate those external routes to all routers inside their own AS."
  },
  {
    "id": 69,
    "section": 6,
    "topic": "BGP Attributes & OSPF",
    "question": "In a BGP advertisement, what do `AS-PATH` and `NEXT-HOP` tell an internal router?",
    "options": [
      "`AS-PATH` lists local subnets; `NEXT-HOP` sets the datagram's IPv4 TTL limit",
      "`AS-PATH` lists traversed ASes; `NEXT-HOP` names the gateway IP toward the next AS",
      "`AS-PATH` gives intra-AS OSPF cost; `NEXT-HOP` gives the destination host's MAC",
      "`AS-PATH` identifies the DNS TLD; `NEXT-HOP` identifies the NAT WAN port"
    ],
    "answer": 1,
    "explanation": "`AS-PATH` records the sequence of ASes the advertisement passed through (for loop prevention and path length), while `NEXT-HOP` gives the router interface IP leading to the next AS (which internal routers reach via OSPF)."
  },
  {
    "id": 70,
    "section": 6,
    "topic": "Hot Potato & BGP Selection",
    "question": "What is the standard top-three priority order for BGP route selection when multiple routes reach the same prefix?",
    "options": [
      "Closest NEXT-HOP (hot potato) -> shortest AS-PATH -> Local Preference",
      "Shortest AS-PATH -> lowest router IP -> highest Local Preference",
      "Lowest OSPF weight -> largest MTU -> shortest AS-PATH",
      "Local Preference -> shortest AS-PATH -> closest NEXT-HOP (hot potato)"
    ],
    "answer": 3,
    "explanation": "BGP first applies policy via highest Local Preference, then chooses the shortest AS-PATH, and then uses hot-potato routing (closest NEXT-HOP by lowest intra-AS OSPF cost) to exit the local AS cheaply."
  },
  {
    "id": 71,
    "section": 6,
    "topic": "SDN Control Plane",
    "question": "How does a logically centralized SDN control plane populate router forwarding tables?",
    "options": [
      "Every router floods link-state advertisements and runs Dijkstra independently",
      "A remote controller computes tables and pushes them to local Control Agents",
      "Routers learn destination IPs automatically by flooding unknown packets",
      "End hosts send BGP updates directly to every switch on the path"
    ],
    "answer": 1,
    "explanation": "In SDN, a logically centralized remote controller computes forwarding/flow tables and communicates with local Control Agents (CAs) on routers, rather than running independent per-router routing engines."
  },
  {
    "id": 72,
    "section": 6,
    "topic": "ICMP & Traceroute",
    "question": "Which ICMP messages allow `traceroute` to discover intermediate routers and recognize when probes reach the final destination?",
    "options": [
      "Type 8 Code 0 (Echo Request) from routers; Type 0 Code 0 (Echo Reply) from switches",
      "Type 11 Code 0 (TTL Expired) from routers; Type 3 Code 3 (Port Unreachable) from destination",
      "Type 4 Code 0 (Source Quench) from routers; Type 12 Code 0 (Bad Header) from destination",
      "Type 3 Code 3 (Port Unreachable) from routers; Type 11 Code 0 (TTL Expired) from destination"
    ],
    "answer": 1,
    "explanation": "Traceroute sends probes with TTL = 1, 2, 3, ...; each nth router discards the expired packet and sends ICMP Type 11 Code 0 (TTL Expired). Reaching the destination host triggers ICMP Type 3 Code 3 (Port Unreachable), telling traceroute to stop."
  },
  {
    "id": 73,
    "section": 7,
    "topic": "Link Layer Implementation",
    "question": "Where are the Link and Physical layers primarily implemented inside an end host?",
    "options": [
      "Inside the DNS resolver cache stored in host RAM",
      "Exclusively inside core ISP border gateway routers",
      "In the network adapter (NIC) or integrated chipset",
      "Inside the user-space web browser JavaScript runtime"
    ],
    "answer": 2,
    "explanation": "Link and physical layer functions (framing, medium access, CRC, signaling) are implemented in each node's NIC/chipset using hardware controllers, firmware, and OS driver software."
  },
  {
    "id": 74,
    "section": 7,
    "topic": "Multiple Access Protocols",
    "question": "In a 6-node LAN using TDMA or FDMA, only 3 nodes have data to send. What happens to the time slots or frequency bands owned by the 3 idle nodes?",
    "options": [
      "They trigger Ethernet collisions across the remaining active nodes",
      "They cause the central switch to flood every frame out all ports",
      "They go unused, capping active nodes to their fixed share",
      "They automatically merge into one high-speed random-access slot"
    ],
    "answer": 2,
    "explanation": "Channel partitioning protocols (TDMA time slots, FDMA frequency bands) grant each node an exclusive slice; whenever a station is idle, its assigned slice sits wasted."
  },
  {
    "id": 75,
    "section": 7,
    "topic": "MAC vs IP Addresses",
    "question": "Why is a 48-bit MAC address considered portable (flat), whereas a 32-bit IP address is non-portable (hierarchical)?",
    "options": [
      "A MAC is 32 bits assigned by ICANN; an IP is 48 bits assigned by IEEE",
      "A MAC stays with the NIC across LANs; an IP depends on the attached subnet",
      "A MAC changes on every DHCP lease; an IP is burned permanently into hardware",
      "A MAC routes datagrams globally; an IP works only inside one Ethernet cable"
    ],
    "answer": 1,
    "explanation": "IEEE-allocated 48-bit MAC addresses stay fixed to the adapter wherever it moves (like an SSN), while 32-bit IP addresses encode subnet hierarchy (like a postal address) and change when moving to another subnet."
  },
  {
    "id": 76,
    "section": 7,
    "topic": "ARP Operation",
    "question": "Host A knows Host B's IP on the same LAN but not B's MAC address. How are the ARP query and ARP reply addressed at Layer 2?",
    "options": [
      "Both query and reply are broadcast to `FF-FF-FF-FF-FF-FF` over UDP",
      "Query unicast directly to B's IP; reply broadcast to all LAN nodes",
      "Query sent to root DNS server; reply returned inside a TCP SYN-ACK",
      "Query broadcast to `FF-FF-FF-FF-FF-FF`; reply unicast back to A"
    ],
    "answer": 3,
    "explanation": "A broadcasts an ARP query (`FF-FF-FF-FF-FF-FF`) across the LAN asking who owns B's IP. Only B responds with a unicast ARP reply containing its MAC address, which A caches in its ARP table with a TTL (~20 min)."
  },
  {
    "id": 77,
    "section": 7,
    "topic": "Cross-LAN IP & MAC Addressing",
    "question": "Host A (`10.1.1.10`, `AA-AA`) sends a packet to Host B (`10.2.2.20`, `BB-BB`) through Router R (LAN-A `R1-11`, LAN-B `R2-22`). What IP and MAC headers appear on hop **A -> R** and hop **R -> B**?",
    "options": [
      "A->R: IP `A->R`, MAC `AA-AA->BB-BB`; R->B: IP `R->B`, MAC `R1-11->BB-BB`",
      "A->R: IP `A->B`, MAC `R1-11->AA-AA`; R->B: IP `B->A`, MAC `BB-BB->R2-22`",
      "A->R: IP `A->B`, MAC `AA-AA->R1-11`; R->B: IP `A->B`, MAC `R2-22->BB-BB`",
      "A->R: IP `A->B`, MAC `AA-AA->BB-BB`; R->B: IP `A->B`, MAC `AA-AA->BB-BB`"
    ],
    "answer": 2,
    "explanation": "End-to-end IP addresses (`src=A, dst=B`) remain unchanged across routers (absent NAT), while Link-layer MAC addresses change on every hop (`AA-AA -> R1-11`, then `R2-22 -> BB-BB`)."
  },
  {
    "id": 78,
    "section": 7,
    "topic": "Ethernet Frame Structure",
    "question": "In an Ethernet frame, what are the roles of the 8-byte Preamble, the Type field, and the CRC?",
    "options": [
      "MAC learning, congestion signaling, and link-layer ACKs",
      "Clock synchronization, upper-layer demux, and error detection",
      "DHCP discovery, IP fragmentation, and router authentication",
      "Payload encryption, TCP port routing, and hop-count limiting"
    ],
    "answer": 1,
    "explanation": "The preamble (`10101010` x7 + `10101011`) synchronizes receiver clocks, Type identifies the upper-layer protocol (e.g., IP/ARP) for demultiplexing, and CRC detects corrupted frames so the NIC drops them."
  },
  {
    "id": 79,
    "section": 7,
    "topic": "Ethernet Service Model",
    "question": "What does a receiving Ethernet NIC do when an arriving frame fails its CRC check?",
    "options": [
      "Repairs flipped bits using the IPv4 header checksum field",
      "Floods the corrupted frame back out to all switch ports",
      "Silently drops the frame without sending any ACK or NACK",
      "Sends a link-layer NACK requesting immediate NIC retransmission"
    ],
    "answer": 2,
    "explanation": "Standard Ethernet is connectionless and unreliable: no handshake occurs between NICs, and frames failing CRC (or addressed to another non-broadcast MAC) are simply discarded, leaving reliability to upper layers like TCP."
  },
  {
    "id": 80,
    "section": 7,
    "topic": "Switched vs Bus Ethernet",
    "question": "Why does modern switched star-topology Ethernet allow simultaneous collision-free transfers like `A -> A'` and `B -> B'`?",
    "options": [
      "Switched Ethernet replaces MAC headers with IPv6 flow labels",
      "Switched Ethernet assigns each host a separate wireless channel",
      "Switches broadcast every frame simultaneously on a shared coax bus",
      "Each host has a dedicated buffered link to the switch"
    ],
    "answer": 3,
    "explanation": "Unlike legacy shared coax bus Ethernet (one collision domain), a Layer-2 switch gives each host a dedicated spoke and buffers frames, letting non-overlapping pairs transmit concurrently without collisions."
  },
  {
    "id": 81,
    "section": 7,
    "topic": "Switch Self-Learning",
    "question": "When a frame from `Source = Host A` addressed to `Dest = Host B` arrives on Port 1 of a switch with an empty switch table, what does the switch do?",
    "options": [
      "Floods all ports including Port 1 without updating its table",
      "Sends an ARP query to learn Host B's switch port first",
      "Learns `(B, Port 1)` and drops the frame immediately",
      "Learns `(A, Port 1)` and floods all ports except Port 1"
    ],
    "answer": 3,
    "explanation": "Switches self-learn from the **source** MAC (`(A, Port 1, TTL)`). Because `B` is not yet in the switch table, the switch floods the frame out every interface except the arriving Port 1."
  },
  {
    "id": 82,
    "section": 7,
    "topic": "Switch Same-Port Filtering",
    "question": "A frame from Host X to Host Y arrives on Port 2 of a switch whose table already maps Host Y to Port 2. What action does the switch take?",
    "options": [
      "Drops (filters) the frame",
      "Rewrites the destination MAC to broadcast",
      "Forwards the frame back out Port 2",
      "Floods the frame out all other ports"
    ],
    "answer": 0,
    "explanation": "When the destination MAC lives on the same interface from which the frame arrived, the switch filters (drops) it rather than echoing it back or flooding other segments."
  },
  {
    "id": 83,
    "section": 7,
    "topic": "Switches vs Routers",
    "question": "Which statement accurately compares Layer-2 Ethernet switches and Layer-3 routers?",
    "options": [
      "Switches forward on IPs via OSPF/BGP; routers forward on MACs via flooding",
      "Switches divide a LAN into multiple IP subnets; routers create one broadcast domain",
      "Switches forward on MACs via self-learning; routers forward on IPs via routing protocols",
      "Switches never store-and-forward frames; routers never buffer outgoing datagrams"
    ],
    "answer": 2,
    "explanation": "Both are store-and-forward devices with forwarding tables, but switches operate at Layer 2 using MAC addresses and self-learning, while routers operate at Layer 3 using IP addresses and routing algorithms."
  },
  {
    "id": 84,
    "section": 7,
    "topic": "Day in the Life of a Web Request",
    "question": "A newly booted laptop plugs into an Ethernet LAN with empty caches and opens `http://www.example.com`. In what order do the protocols run?",
    "options": [
      "DNS -> DHCP -> ARP -> HTTP -> TCP handshake",
      "DHCP -> ARP -> DNS -> TCP handshake -> HTTP",
      "DHCP -> DNS -> ARP -> HTTP -> TCP handshake",
      "ARP -> TCP handshake -> DHCP -> DNS -> HTTP"
    ],
    "answer": 1,
    "explanation": "First DHCP leases an IP + gateway IP + DNS IP; second ARP resolves the gateway router's MAC; third DNS resolves the web hostname to an IP; fourth TCP runs the 3-way handshake; fifth HTTP fetches the page."
  },
  {
    "id": 85,
    "section": 8,
    "topic": "Infrastructure vs Ad Hoc Mode",
    "question": "How does wireless infrastructure mode differ from wireless ad hoc mode?",
    "options": [
      "Ad hoc requires cellular base stations; infrastructure forbids wired links",
      "Infrastructure uses base stations; ad hoc routes directly among peers",
      "Ad hoc places Ethernet switches in the center; infrastructure omits handoff",
      "Infrastructure supports only stationary hosts; ad hoc supports only 4G LTE"
    ],
    "answer": 1,
    "explanation": "In infrastructure mode, base stations connect wireless hosts to the wired network and support handoff. In ad hoc mode, there are no base stations—nodes organize and forward directly among themselves."
  },
  {
    "id": 86,
    "section": 8,
    "topic": "Wireless Link Impairments",
    "question": "Which trio of physical phenomena specifically degrades wireless radio links compared to wired links?",
    "options": [
      "TCP slow start, BGP loops, and DNS TTL expiry",
      "Clock drift, Ethernet preamble loss, and CRC padding",
      "Path loss, RF interference, and multipath propagation",
      "ARP flooding, NAT translation, and IPv4 fragmentation"
    ],
    "answer": 2,
    "explanation": "Radio links experience path loss (attenuation through distance/matter), interference in shared spectrum (e.g., 2.4 GHz), and multipath propagation where reflected signal copies arrive slightly offset in time."
  },
  {
    "id": 87,
    "section": 8,
    "topic": "SNR, BER & Rate Adaptation",
    "question": "When a mobile Wi-Fi laptop moves farther from its AP so SNR drops and BER climbs too high, how does 802.11 rate adaptation respond?",
    "options": [
      "Increases TCP `cwnd` to offset the higher wireless bit-error rate",
      "Steps down to a lower-rate modulation with better noise tolerance",
      "Disables frame CRC checks so bit errors are ignored at Layer 2",
      "Steps up to QAM256 to finish sending packets before disconnecting"
    ],
    "answer": 1,
    "explanation": "High-throughput modulations (like QAM256) need high SNR. When SNR falls and BER exceeds thresholds, 802.11 adapts by shifting to a lower-rate modulation (e.g., QAM16 -> BPSK) that achieves an acceptable BER at lower SNR."
  },
  {
    "id": 88,
    "section": 8,
    "topic": "Hidden Terminal Problem",
    "question": "Nodes A and B hear each other, and nodes B and C hear each other, but A and C cannot hear each other. What failure can result?",
    "options": [
      "A and C refuse to transmit even when the channel is idle",
      "B permanently drops frames because A and C share one IP",
      "A and C both sense an idle channel and collide at B",
      "B's antenna stops receiving beacons from its own AP"
    ],
    "answer": 2,
    "explanation": "In the Hidden Terminal Problem, attenuation or obstacles prevent A and C from hearing each other's transmissions, so both transmit to B simultaneously and interfere at B's receiver."
  },
  {
    "id": 89,
    "section": 8,
    "topic": "CDMA Encoding & Decoding",
    "question": "Two CDMA senders use orthogonal codes `c1 = (1, 1, 1, 1)` and `c2 = (1, -1, 1, -1)`. Sender 1 sends `d1 = -1` and Sender 2 sends `d2 = +1`. What is the channel sum `z`, and what does `(z · c1) / 4` decode?",
    "options": [
      "`z = (-2, 0, -2, 0)`; `d1 = -1`",
      "`z = (0, -2, 0, -2)`; `d1 = -1`",
      "`z = (2, 0, 2, 0)`; `d1 = +1`",
      "`z = (0, 2, 0, 2)`; `d1 = +1`"
    ],
    "answer": 1,
    "explanation": "`d1*c1 = (-1,-1,-1,-1)` and `d2*c2 = (1,-1,1,-1)`. Their sum is `z = (0, -2, 0, -2)`. Receiver 1 computes `(0*1 + (-2)*1 + 0*1 + (-2)*1) / 4 = -4 / 4 = -1`, cleanly recovering `d1`."
  },
  {
    "id": 90,
    "section": 8,
    "topic": "802.11 Scanning & CSMA/CA",
    "question": "Why does IEEE 802.11 use CSMA/CA (Collision Avoidance) instead of Ethernet's CSMA/CD (Collision Detection)?",
    "options": [
      "CSMA/CD requires fiber-optic cables and cannot run on copper or radio",
      "Strong self-transmission drowns weak received signals, plus hidden terminals",
      "Wireless spectrum uses FDMA exclusively so collisions never happen",
      "802.11 frames omit MAC addresses and cannot identify colliding senders"
    ],
    "answer": 1,
    "explanation": "A wireless transceiver's outgoing signal is far stronger than incoming faded signals, preventing reliable transmit-while-listening collision detection, and hidden terminals cause collisions only visible at the receiver—so 802.11 uses CSMA/CA."
  },
  {
    "id": 91,
    "section": 8,
    "topic": "802.11 Passive vs Active Scanning",
    "question": "How does 802.11 passive scanning differ from active scanning when discovering nearby Access Points?",
    "options": [
      "Passive listens for AP beacons; active broadcasts Probe Requests",
      "Passive broadcasts Probe Requests; active waits silently for beacons",
      "Passive runs DHCP first; active skips AP association entirely",
      "Passive works only in ad hoc mode; active works only on 5 GHz"
    ],
    "answer": 0,
    "explanation": "In passive scanning, the host listens across channels for periodic AP beacon frames (containing SSID and AP MAC). In active scanning, the host broadcasts Probe Request frames and collects Probe Responses before associating."
  },
  {
    "id": 92,
    "section": 8,
    "topic": "802.11 Frame Addresses",
    "question": "In 802.11 infrastructure mode, when wireless host H1 sends a frame via AP to first-hop router R1, what is placed in Address 1, Address 2, and Address 3?",
    "options": [
      "Addr 1: AP MAC; Addr 2: H1 MAC; Addr 3: R1 MAC",
      "Addr 1: R1 MAC; Addr 2: AP MAC; Addr 3: H1 MAC",
      "Addr 1: H1 MAC; Addr 2: R1 MAC; Addr 3: AP MAC",
      "Addr 1: AP MAC; Addr 2: R1 MAC; Addr 3: broadcast MAC"
    ],
    "answer": 0,
    "explanation": "Address 1 is the immediate wireless destination (AP), Address 2 is the wireless transmitter (H1), and Address 3 carries R1's MAC so the AP can translate the 802.11 frame into a standard wired 802.3 frame (`src=H1, dst=R1`). Address 4 is used only in ad hoc mode."
  },
  {
    "id": 93,
    "section": 8,
    "topic": "4G LTE Control vs Data Plane",
    "question": "In the 4G LTE Enhanced Packet Core (EPC), which pair correctly matches the control-plane mobility manager and the Internet-facing data-plane gateway?",
    "options": [
      "P-GW (control plane) and HSS (data-plane gateway + NAT)",
      "S-GW (control plane) and eNode-B (Internet gateway + NAT)",
      "HSS (control plane) and MME (data-plane gateway + NAT)",
      "MME (control plane) and P-GW (data-plane gateway + NAT)"
    ],
    "answer": 3,
    "explanation": "MME manages the control plane (authenticating the UE with the home HSS, handover, paging, and tunnel setup). S-GW and P-GW carry data-plane GTP-U/UDP tunnels, with P-GW serving as the Internet gateway router (providing NAT)."
  },
  {
    "id": 94,
    "section": 8,
    "topic": "LTE GTP-U Tunneling & Handover",
    "question": "During a 4G LTE handover to a new base station (target BS), how does the packet core redirect the mobile's data plane?",
    "options": [
      "Source BS assigns the smartphone a brand-new 64-bit SIM IMSI identifier",
      "Correspondent host tears down TCP and runs a new DNS lookup for the tower",
      "Mobile broadcasts a new BGP `/32` route to every Internet router worldwide",
      "Target BS notifies MME, which instructs S-GW to switch its GTP-U tunnel endpoint"
    ],
    "answer": 3,
    "explanation": "After the target BS allocates radio slots and the mobile switches over, the target BS notifies the MME, which updates the S-GW's GTP-U/UDP tunnel endpoint to point to the target BS—allowing seamless mobility."
  },
  {
    "id": 95,
    "section": 8,
    "topic": "Indirect vs Direct Mobile Routing",
    "question": "What is the main tradeoff between **indirect routing** and **direct routing** for a roaming mobile node?",
    "options": [
      "Indirect needs no home subscriber database; direct adds `/32` mobile entries to every router",
      "Indirect avoids triangle routing completely; direct tunnels every packet via the home gateway",
      "Indirect breaks active TCP sessions on moves; direct keeps mobility hidden from correspondents",
      "Indirect is transparent but has triangle routing; direct avoids it but is non-transparent"
    ],
    "answer": 3,
    "explanation": "In indirect routing, correspondents always send to the permanent home address and the home gateway tunnels to the visited network (transparent, preserves TCP, but suffers triangle routing). Direct routing queries the home network for the care-of-address to send directly, avoiding triangle routing at the cost of transparency."
  },
  {
    "id": 96,
    "section": 8,
    "topic": "Wireless Impact on TCP",
    "question": "Why does standard TCP often underperform over wireless and mobile links?",
    "options": [
      "TCP cannot operate over 802.11 or LTE frames without disabling port numbers",
      "TCP mistakes wireless bit-error or handover losses for congestion and shrinks `cwnd`",
      "Wireless base stations strip TCP sequence numbers from every forwarded segment",
      "TCP switches permanently to connectionless UDP whenever SNR drops below 20 dB"
    ],
    "answer": 1,
    "explanation": "Classic TCP assumes packet loss means router buffer congestion. When wireless bit errors or brief handovers drop packets, TCP unnecessarily cuts `cwnd`, lowering throughput even when the core network is uncongested."
  },
  {
    "id": 97,
    "section": 9,
    "topic": "One-Way Hash Functions",
    "question": "Which two security properties define a cryptographic one-way hash function `H`?",
    "options": [
      "Linearity under XOR and automatic error correction of flipped bits",
      "Fixed 32-bit length and reliance on a shared secret AES key",
      "Reversible decryption with a public key and random salt output",
      "Preimage resistance (one-way) and collision resistance"
    ],
    "answer": 3,
    "explanation": "A cryptographic hash must be one-way (infeasible to recover `m` from `H(m)`) and collision resistant (infeasible to find `m1 != m2` with `H(m1) = H(m2)`). Both MD5 and SHA-1 have broken collision resistance, while SHA-2 (SHA-256/512) and SHA-3 remain secure."
  },
  {
    "id": 98,
    "section": 9,
    "topic": "One-Time Pad",
    "question": "Encrypting `M = 0110 1001` with One-Time Pad key `K = 1011 0101` (`C = K XOR M`) yields what ciphertext, and what is OTP's main drawback?",
    "options": [
      "`1101 1100`; key must be as long as the message and never reused",
      "`1111 1101`; every block requires a separate Certificate Authority",
      "`1101 1100`; XOR encryption cannot be inverted without a public key",
      "`0010 0001`; key is restricted to 56 bits and vulnerable to brute force"
    ],
    "answer": 0,
    "explanation": "Bitwise XOR of `0110 1001` and `1011 0101` produces `1101 1100`. Though information-theoretically secure when used properly, OTP is impractical at scale because the shared key must match the message length and can never be reused."
  },
  {
    "id": 99,
    "section": 9,
    "topic": "DES vs AES",
    "question": "How do DES and AES compare in block size and key length?",
    "options": [
      "DES: 64-bit block, 256-bit key only; AES: 256-bit block, 64/128-bit key",
      "DES: 64-bit block, 56-bit key; AES: 128-bit block, 128/192/256-bit key",
      "DES: 128-bit block, 128/192-bit key; AES: 64-bit block, 56-bit key only",
      "DES: asymmetric 1024-bit public cipher; AES: one-way 128-bit hash digest"
    ],
    "answer": 1,
    "explanation": "DES (1976) uses a 64-bit block and weak 56-bit key (strengthened somewhat by 3DES). AES (2001 NIST standard) uses a 128-bit block with 128-, 192-, or 256-bit symmetric keys."
  },
  {
    "id": 100,
    "section": 9,
    "topic": "ECB vs CBC & Padding",
    "question": "Why is CBC mode preferred over ECB mode for encrypting multi-block files?",
    "options": [
      "ECB requires a random IV per file, making decryption slower than CBC",
      "ECB uses asymmetric RSA keys while CBC uses symmetric AES keys",
      "CBC chains blocks with an IV to hide repeated plaintext blocks",
      "CBC eliminates the need for plaintext padding on short final blocks"
    ],
    "answer": 2,
    "explanation": "In ECB mode, identical plaintext blocks always produce identical ciphertext blocks, leaking visual/structural patterns. CBC XORs each plaintext block with the prior ciphertext block (starting from an IV) to hide repetition. Both still need unambiguous padding (not plain zero bits)."
  },
  {
    "id": 101,
    "section": 9,
    "topic": "RSA Key Generation Math",
    "question": "In RSA with `p = 3`, `q = 11`, and public exponent `e = 3`, what are `n`, `(p-1)(q-1)`, and the smallest positive private key `d`?",
    "options": [
      "`n = 33`, `phi = 20`, `d = 7`",
      "`n = 33`, `phi = 33`, `d = 7`",
      "`n = 33`, `phi = 20`, `d = 11`",
      "`n = 20`, `phi = 33`, `d = 13`"
    ],
    "answer": 0,
    "explanation": "`n = 3 * 11 = 33` and `(p-1)(q-1) = 2 * 10 = 20`. Since `gcd(3, 20) = 1`, we solve `3 * d ≡ 1 (mod 20)`: `3 * 7 = 21 = 20 + 1`, giving `d = 7`."
  },
  {
    "id": 102,
    "section": 9,
    "topic": "RSA Encryption Math",
    "question": "Using RSA public key `(n = 33, e = 3)`, what ciphertext `C = M^e mod n` results from encrypting plaintext `M = 4`?",
    "options": [
      "16",
      "31",
      "21",
      "12"
    ],
    "answer": 1,
    "explanation": "`C = 4^3 mod 33 = 64 mod 33 = 64 - 33 = 31`."
  },
  {
    "id": 103,
    "section": 9,
    "topic": "RSA Signatures & Hybrid Email",
    "question": "How does Alice sign a message `m` with RSA, and how does hybrid secure email combine AES and RSA for confidentiality?",
    "options": [
      "Sign `AES_K(m)`; hybrid sends `K` in cleartext and hashes `m` with MD5 for confidentiality",
      "Sign `H(m)^d mod n`; hybrid encrypts `m` with AES key `K` and encrypts `K` with Bob's public `e`",
      "Sign `m^e mod n`; hybrid encrypts both `m` and `K` directly with Alice's RSA public key `e`",
      "Sign `H(m)^e mod n`; hybrid encrypts `m` with Bob's RSA key `d` and encrypts `K` with SHA-256"
    ],
    "answer": 1,
    "explanation": "Alice signs the hash with her **private** key (`s = H(m)^d mod n`), verified via `s^e ≡ H(m) mod n` (hashing prevents `m` vs `m+n` collision). Hybrid encryption uses fast AES with a random key `K` for `m`, and encrypts only `K` with Bob's RSA **public** key `e`."
  },
  {
    "id": 104,
    "section": 9,
    "topic": "Diffie-Hellman Math",
    "question": "In Diffie-Hellman with `p = 7` and `g = 3`, an eavesdropper captures Alice's `A = 3^x mod 7 = 2` and Bob's `B = 3^y mod 7 = 5`. What is their shared secret key `g^(xy) mod 7`?",
    "options": [
      "4",
      "6",
      "2",
      "5"
    ],
    "answer": 0,
    "explanation": "Since `3^2 = 9 ≡ 2 (mod 7)`, Alice's secret is `x = 2`. Raising Bob's public value `B = 5` to `x = 2` gives `5^2 mod 7 = 25 mod 7 = 25 - 21 = 4`. Large primes make solving `x` infeasible (Discrete Logarithm Assumption)."
  },
  {
    "id": 105,
    "section": 9,
    "topic": "PKI, Certificates & TLS",
    "question": "Why does TLS rely on CA-signed X.509 certificates during its handshake before deriving symmetric session keys?",
    "options": [
      "To bind a server's identity to its public key against MITM",
      "To compress HTTP/1.1 HTML responses before passing them to TCP",
      "To assign the client a private IPv4 address via DHCP discovery",
      "To replace the TCP 3-way handshake with a single UDP datagram"
    ],
    "answer": 0,
    "explanation": "Without a trusted CA's X.509 signature (verified via pre-installed Root CAs, checking expiry and hostname CN), an attacker could substitute their own public key (MITM). Once authenticated, TLS derives pre-master -> master -> symmetric session keys for fast record encryption."
  },
  {
    "id": 106,
    "section": 9,
    "topic": "IPsec Modes, AH vs ESP & SAs",
    "question": "In IPsec, how do Tunnel mode vs Transport mode and ESP vs AH compare?",
    "options": [
      "Both AH and ESP run over TCP port 443 and leave the IP payload plaintext",
      "Tunnel wraps the full IP datagram; ESP adds confidentiality over AH",
      "Tunnel mode is stateless and connectionless; Transport uses IKE and SPI",
      "Transport wraps the full IP datagram; AH adds confidentiality over ESP"
    ],
    "answer": 1,
    "explanation": "Transport mode protects only the IP payload; Tunnel mode encapsulates the entire original IP datagram in a new IP header. ESP provides confidentiality, integrity, and auth (unlike AH, which omits confidentiality). IPsec is connection-oriented via directional SAs (SPI, sequence numbers against replay, SPD 'what' vs SAD 'how', keyed via IKE)."
  },
  {
    "id": 107,
    "section": 9,
    "topic": "Stateless vs Stateful Firewalls",
    "question": "What does a stateless rule dropping incoming TCP segments with `ACK = 0` accomplish, and how does a stateful firewall go further?",
    "options": [
      "Drops every TCP segment after the handshake; stateful replaces IPsec sequence IDs",
      "Blocks internal web browsing while allowing Telnet; stateful filters only MACs",
      "Blocks inbound TCP setup while allowing outbound; stateful tracks flow states",
      "Allows external SYN packets into the LAN; stateful scans ACL rules bottom to top"
    ],
    "answer": 2,
    "explanation": "Inbound TCP SYNs have `ACK = 0`, whereas replies to internal clients' outbound connections carry `ACK = 1`, so dropping inbound `ACK = 0` stops unsolicited inbound TCP connections. Stateful firewalls track connection tables (`NEW`, `ESTABLISHED`, `RELATED`, `INVALID`) instead of inspecting packets in isolation."
  },
  {
    "id": 108,
    "section": 9,
    "topic": "Intrusion Detection Systems (IDS)",
    "question": "What capabilities distinguish an Intrusion Detection System (IDS) from a standard packet-filtering firewall?",
    "options": [
      "Signing X.509 digital certificates for web servers inside the DMZ",
      "Filtering strictly on IP addresses and TCP/UDP port numbers in an ACL",
      "Deep packet inspection of payloads and cross-session attack correlation",
      "Translating private `10.0.0.0/8` LAN addresses into a single WAN IP"
    ],
    "answer": 2,
    "explanation": "Packet filters inspect only TCP/IP headers per packet. An IDS performs deep packet inspection (matching payloads against malware/attack strings) and correlates activity across multiple sessions to detect port scans, network mapping, and DoS attacks."
  }
]
});
