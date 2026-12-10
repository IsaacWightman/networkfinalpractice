// Computer Networks Final Practice Question Bank
window.EXAM_SECTIONS = [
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
];

window.EXAM_QUESTIONS = [
  {
    "id": 1,
    "section": 1,
    "topic": "Protocols & Standards",
    "question": "Which statement best defines a computer network protocol?",
    "options": [
      "A routing table stored inside an edge router that maps IP prefixes to physical ports",
      "A software firewall policy that blocks unencrypted traffic from entering a LAN",
      "A specification defining the format and order of messages exchanged between entities, along with actions taken on transmission and receipt",
      "A hardware cable standard specifying copper thickness and connector pinouts"
    ],
    "answer": 2,
    "explanation": "A network protocol defines the format and ordering of messages sent and received among communicating entities, as well as the actions taken when messages are transmitted or received. Cable geometry belongs to physical media specifications, not the general definition of a protocol."
  },
  {
    "id": 2,
    "section": 1,
    "topic": "Internet Standards",
    "question": "Which organization develops Internet standards published as Request for Comments (RFC) documents?",
    "options": [
      "ITU-T (International Telecommunication Union)",
      "IETF (Internet Engineering Task Force)",
      "ICANN (Internet Corporation for Assigned Names and Numbers)",
      "IEEE (Institute of Electrical and Electronics Engineers)"
    ],
    "answer": 1,
    "explanation": "The IETF produces Internet standards such as TCP, IP, HTTP, and SMTP, published as RFC documents. IEEE standardizes LAN/WLAN technologies like 802.3 and 802.11, while ICANN coordinates IP address blocks and the DNS root zone."
  },
  {
    "id": 3,
    "section": 1,
    "topic": "Access Networks",
    "question": "What is the key architectural difference between DSL and Hybrid Fiber-Coax (cable) residential access networks?",
    "options": [
      "DSL gives each home a dedicated line to the central office DSLAM, whereas cable homes share a common access link to the cable headend CMTS",
      "Cable networks cannot carry voice and data simultaneously, whereas DSL multiplexes them on separate fibers",
      "Cable uses existing twisted-pair telephone wiring to a DSLAM, whereas DSL requires fiber to the curb",
      "DSL shares a single broadcast coax medium among neighboring homes, whereas cable provides a dedicated line to the central office"
    ],
    "answer": 0,
    "explanation": "DSL sends each household's traffic over its dedicated telephone line to a DSLAM at the telephone central office. In contrast, cable (HFC) connects multiple homes to a shared coaxial/fiber broadcast medium terminating at the CMTS in the cable headend."
  },
  {
    "id": 4,
    "section": 1,
    "topic": "Home Networks",
    "question": "A wireless laptop at home requests a webpage from an external web server. Which sequence correctly traces the devices its outbound packet traverses to leave the home network?",
    "options": [
      "Laptop -> Router/NAT -> Ethernet Switch -> Wireless Access Point -> ISP",
      "Laptop -> Wireless Access Point -> Router/NAT -> Cable/DSL Modem -> ISP",
      "Laptop -> Modem -> Wireless Access Point -> Router -> ISP",
      "Laptop -> Cable/DSL Modem -> DNS Server -> Router/NAT -> ISP"
    ],
    "answer": 1,
    "explanation": "A Wi-Fi device first transmits over 802.11 to the Wireless Access Point, which passes frames to the home router (performing routing, NAT, and firewalling), then through the cable or DSL modem (which modulates signals for the access line) out to the ISP."
  },
  {
    "id": 5,
    "section": 1,
    "topic": "Physical Media",
    "question": "Why is optical fiber preferred over copper twisted-pair for high-speed long-distance backbone links?",
    "options": [
      "Optical fiber offers very high transmission rates, low attenuation/error rates, and immunity to electromagnetic interference",
      "Optical fiber automatically performs link-layer error retransmission in glass",
      "Optical fiber propagates light faster than the speed of light in vacuum",
      "Optical fiber uses unguided electromagnetic waves that bypass physical repeaters"
    ],
    "answer": 0,
    "explanation": "Fiber-optic cables transmit light pulses through glass fiber, achieving tens to hundreds of Gbps with very low bit-error rates, widely spaced repeaters, and complete immunity to electromagnetic noise. Note that light in glass travels at roughly 2 x 10^8 m/s (slower than vacuum)."
  },
  {
    "id": 6,
    "section": 1,
    "topic": "Physical Media",
    "question": "Which characteristic is specifically associated with a geosynchronous satellite radio link?",
    "options": [
      "Exclusive operation within 30 meters indoors",
      "High end-to-end propagation delay of roughly 270 ms",
      "Guided propagation through coaxial shielding",
      "Zero propagation delay because signals travel through open space"
    ],
    "answer": 1,
    "explanation": "Geosynchronous satellites orbit at high altitude (~36,000 km), causing round-trip/end-to-end propagation delays around 270 ms despite operating over unguided radio waves."
  },
  {
    "id": 7,
    "section": 1,
    "topic": "Store-and-Forward",
    "question": "A source sends a single 10 Mbit packet to a destination through one store-and-forward router. Both links have transmission rate R = 2 Mbps, and propagation, processing, and queueing delays are negligible. What is the total end-to-end delay?",
    "options": [
      "7.5 seconds",
      "10 seconds",
      "5 seconds",
      "20 seconds"
    ],
    "answer": 1,
    "explanation": "Each hop has transmission delay L/R = 10 Mbits / 2 Mbps = 5 seconds. Because a store-and-forward router must receive the entire packet before starting to transmit it onto the second link, the total end-to-end delay over 2 links is 2 * (L/R) = 2 * 5 = 10 seconds."
  },
  {
    "id": 8,
    "section": 1,
    "topic": "Transmission vs Propagation",
    "question": "Which statement accurately distinguishes transmission delay from propagation delay?",
    "options": [
      "Transmission delay (L/R) is the time to push all packet bits onto the link; propagation delay (d/s) is the time for a bit to travel across the physical link",
      "Transmission delay occurs only inside routers, whereas propagation delay occurs only inside end hosts",
      "Transmission delay depends on link length d and speed s; propagation delay depends on packet length L and link rate R",
      "Both delays always decrease when the link bandwidth R is doubled"
    ],
    "answer": 0,
    "explanation": "Transmission delay is d_trans = L/R (pushing bits onto the wire), whereas propagation delay is d_prop = d/s (physical travel time of a signal over distance d at speed s). Doubling R halves d_trans but leaves d_prop unchanged."
  },
  {
    "id": 9,
    "section": 1,
    "topic": "Multi-Hop Delay Calculation",
    "question": "A 1,200-byte packet is sent from Host A to Host B across 3 links connected by 2 packet switches. Each link is 2,000 km long with propagation speed 2 x 10^8 m/s and transmission rate 4 Mbps. Each switch incurs 2 ms of nodal processing delay, and queueing delay is zero. What is the total end-to-end delay?",
    "options": [
      "37.2 ms",
      "43.2 ms",
      "41.2 ms",
      "14.4 ms"
    ],
    "answer": 2,
    "explanation": "Convert L = 1,200 bytes = 9,600 bits. Per-link transmission delay = 9,600 / (4 x 10^6) = 0.0024 s = 2.4 ms. Per-link propagation delay = (2 x 10^6 m) / (2 x 10^8 m/s) = 0.01 s = 10 ms. Across 3 links and 2 switches: total = 3(2.4) + 3(10) + 2(2) = 7.2 + 30 + 4 = 41.2 ms."
  },
  {
    "id": 10,
    "section": 1,
    "topic": "Caravan Analogy",
    "question": "In the highway caravan analogy for packet delay, 12 cars pass through a toll booth that takes 15 seconds per car and then travel 150 km at 100 km/hr to the next toll booth. How long until the entire caravan is lined up before the second toll booth?",
    "options": [
      "93 minutes",
      "105 minutes",
      "120 minutes",
      "90 minutes"
    ],
    "answer": 0,
    "explanation": "Time to push all 12 cars through the first toll booth (transmission delay) = 12 * 15 s = 180 s = 3 minutes. Time for the last car to travel 150 km at 100 km/hr (propagation delay) = 1.5 hours = 90 minutes. Total time = 3 + 90 = 93 minutes."
  },
  {
    "id": 11,
    "section": 1,
    "topic": "Queueing & Packet Loss",
    "question": "Under what condition does packet loss occur at a router's output link buffer?",
    "options": [
      "Whenever nodal processing delay is less than one millisecond",
      "Whenever two hosts on different subnets use the same source port number",
      "Whenever a packet arrives at a link whose finite output buffer is already completely full",
      "Whenever link propagation speed exceeds link transmission rate"
    ],
    "answer": 2,
    "explanation": "When the arrival rate of packets exceeds a link's transmission rate, packets queue in the router's finite buffer. If the buffer fills completely, newly arriving packets (or queued packets under a drop policy) must be dropped, resulting in packet loss."
  },
  {
    "id": 12,
    "section": 1,
    "topic": "Forwarding vs Routing",
    "question": "How do the two core router functions—forwarding and routing—differ?",
    "options": [
      "Forwarding uses TCP connections, while routing uses UDP broadcast frames",
      "Forwarding runs only on Layer-2 Ethernet switches, while routing runs only on end hosts",
      "Forwarding determines end-to-end paths across the entire network, while routing moves a packet from an input port to an output port",
      "Forwarding is a local per-router action moving an arriving packet to the appropriate output link, while routing is a network-wide process computing end-to-end paths"
    ],
    "answer": 3,
    "explanation": "Forwarding (data plane) is the local action of moving a packet from a router's input port to the right output port using its forwarding table. Routing (control plane) is the network-wide process that determines the paths packets follow from source to destination."
  },
  {
    "id": 13,
    "section": 1,
    "topic": "Network Core Structure",
    "question": "What is the role of an Internet Exchange Point (IXP) in the Internet's network-of-networks structure?",
    "options": [
      "It assigns private IP addresses to home Wi-Fi clients via DHCP",
      "It translates human-readable hostnames into 32-bit IPv4 addresses",
      "It encrypts application payloads between a browser and a web server",
      "It provides a meeting point where multiple ISPs can peer and exchange traffic directly"
    ],
    "answer": 3,
    "explanation": "An IXP (Internet Exchange Point) is a physical meeting point where multiple ISPs interconnect (peer) to exchange traffic directly rather than routing everything through an upstream tier-1 transit provider."
  },
  {
    "id": 14,
    "section": 1,
    "topic": "Traceroute",
    "question": "When running traceroute (or tracert) to a remote host, what does a row displaying '* * *' at hop 14 indicate?",
    "options": [
      "The link between hop 13 and hop 14 is a trans-oceanic fiber link",
      "All three probes for hop 14 succeeded in under 1 millisecond",
      "No reply was received for any of the three probes at hop 14 (e.g., probes were lost or that router does not send replies)",
      "The destination host has three separate IP addresses"
    ],
    "answer": 2,
    "explanation": "Traceroute sends three probes per hop to measure RTTs. An asterisk (*) means a probe timed out with no reply—either because the probe or reply was lost, or because the router is configured not to return ICMP error messages."
  },
  {
    "id": 15,
    "section": 1,
    "topic": "Protocol Stack",
    "question": "Which list orders the five layers of the Internet protocol stack from top (closest to the user application) to bottom (closest to the wire)?",
    "options": [
      "Application, Network, Transport, Link, Physical",
      "Transport, Application, Network, Physical, Link",
      "Physical, Link, Network, Transport, Application",
      "Application, Transport, Network, Link, Physical"
    ],
    "answer": 3,
    "explanation": "From top to bottom, the 5-layer Internet protocol stack is Application -> Transport -> Network -> Link -> Physical. Each layer relies on services provided by the layer directly below it."
  },
  {
    "id": 16,
    "section": 1,
    "topic": "Encapsulation",
    "question": "What is the standard name for the protocol data unit (PDU) at the Transport, Network, and Link layers, respectively?",
    "options": [
      "Frame, Datagram, Segment",
      "Message, Frame, Datagram",
      "Datagram, Segment, Frame",
      "Segment, Datagram, Frame"
    ],
    "answer": 3,
    "explanation": "An application-layer message is encapsulated into a transport-layer segment, which is encapsulated into a network-layer datagram, which is encapsulated into a link-layer frame."
  },
  {
    "id": 17,
    "section": 1,
    "topic": "Layer Devices",
    "question": "In the standard 5-layer Internet architecture, which layers are implemented by a typical Layer-2 Ethernet switch versus a Layer-3 router?",
    "options": [
      "Switch: Physical only; Router: Physical, Link, Network, and Transport",
      "Switch: Physical and Link; Router: Physical, Link, and Network",
      "Switch: Physical, Link, and Network; Router: all five layers including Application",
      "Both switches and routers implement all five layers to inspect HTTP URLs"
    ],
    "answer": 1,
    "explanation": "A Layer-2 switch implements the Physical and Link layers (inspecting MAC headers), whereas a router implements Physical, Link, and Network layers (inspecting IP headers). Transport and Application layers run on end systems."
  },
  {
    "id": 18,
    "section": 1,
    "topic": "Wireshark Encapsulation",
    "question": "When inspecting a captured HTTP web request in Wireshark's packet details pane, which protocol layers appear nested from outermost (bottom of stack) to innermost (top of stack)?",
    "options": [
      "Ethernet II -> IPv4 -> TCP -> HTTP",
      "Ethernet II -> TCP -> IPv4 -> HTTP",
      "IPv4 -> Ethernet II -> UDP -> HTTP",
      "HTTP -> TCP -> IPv4 -> Ethernet II"
    ],
    "answer": 0,
    "explanation": "Because encapsulation wraps higher-layer payloads inside lower-layer headers, Wireshark displays the outermost link layer first (Ethernet II), then network (IPv4/IPv6), then transport (TCP), and finally application (HTTP)."
  },
  {
    "id": 19,
    "section": 1,
    "topic": "Malware Types",
    "question": "How does a computer worm differ from a computer virus?",
    "options": [
      "A worm cannot enroll hosts into a botnet, whereas a virus always creates a botnet",
      "A worm requires a user to open an infected email attachment, while a virus spreads only via USB drives",
      "A virus requires user interaction to execute an infected object, while a worm can enter a host and execute/propagate itself passively without explicit user execution",
      "A virus only logs keystrokes, whereas a worm only performs IP spoofing"
    ],
    "answer": 2,
    "explanation": "Both viruses and worms are self-replicating malware, but a virus requires receiving and executing an object (such as an attachment), whereas a worm exploits vulnerabilities to passively enter and self-execute on a host."
  },
  {
    "id": 20,
    "section": 1,
    "topic": "Network Attacks",
    "question": "An attacker configures a wireless interface in promiscuous mode on a shared Wi-Fi network to record unencrypted credentials passing nearby. What type of attack is this?",
    "options": [
      "BGP route hijacking",
      "Packet sniffing",
      "Distributed Denial of Service (DDoS)",
      "IP spoofing"
    ],
    "answer": 1,
    "explanation": "Packet sniffing uses a promiscuous network interface on a broadcast or shared medium (such as shared Ethernet or wireless) to passively capture and inspect all passing frames, including cleartext passwords. IP spoofing injects packets with forged source addresses."
  },
  {
    "id": 21,
    "section": 2,
    "topic": "Application Architectures",
    "question": "Which characteristic is true of the client-server architecture but NOT of a pure peer-to-peer (P2P) architecture?",
    "options": [
      "New participating hosts automatically add upload capacity to serve other hosts",
      "There is an always-on server with a permanent IP address, and clients do not communicate directly with one another",
      "Hosts communicate using IP addresses and port numbers",
      "Application code runs exclusively on end systems rather than network-core routers"
    ],
    "answer": 1,
    "explanation": "In client-server architecture, an always-on server with a fixed IP handles requests and clients do not talk directly to each other. In pure P2P, arbitrary intermittently connected end systems communicate directly and contribute service capacity (self-scalability)."
  },
  {
    "id": 22,
    "section": 2,
    "topic": "Process Addressing",
    "question": "Why is a host's 32-bit IP address alone insufficient to deliver an incoming message to the intended network application?",
    "options": [
      "IP addresses are only used at the Link layer, not the Network layer",
      "Multiple network processes may be running simultaneously on the same host, so a port number is also needed to identify the specific receiving process",
      "Web servers do not have IP addresses and rely solely on DNS hostnames",
      "IP addresses change on every hop across routers"
    ],
    "answer": 1,
    "explanation": "An IP address identifies a host interface, while a port number identifies a specific process/socket on that host (e.g., port 80 for HTTP, port 25 for SMTP). Together, IP address + port number address the receiving process."
  },
  {
    "id": 23,
    "section": 2,
    "topic": "App Transport Requirements",
    "question": "Which application category is typically loss-tolerant and time-sensitive, requiring a minimum throughput rather than 100% data integrity?",
    "options": [
      "Static HTML web document download",
      "Real-time audio/video telephony",
      "Electronic mail (SMTP/IMAP)",
      "File transfer (FTP)"
    ],
    "answer": 1,
    "explanation": "Real-time audio/video apps can tolerate small packet losses but require low latency (tens of ms) and minimum bandwidth. File transfer, email, and web documents are elastic and require zero data loss."
  },
  {
    "id": 24,
    "section": 2,
    "topic": "TCP vs UDP Services",
    "question": "Which of the following services is NOT provided by vanilla TCP?",
    "options": [
      "Connection setup before data transfer",
      "Reliable, in-order byte delivery",
      "Minimum throughput guarantees, timing bounds, and encryption",
      "Flow control and congestion control"
    ],
    "answer": 2,
    "explanation": "TCP provides connection setup, reliable delivery, flow control, and congestion control, but it does NOT provide delay/timing guarantees, minimum bandwidth guarantees, or encryption (encryption is added via TLS)."
  },
  {
    "id": 25,
    "section": 2,
    "topic": "TLS Placement",
    "question": "Where is Transport Layer Security (TLS) implemented in the Internet protocol stack?",
    "options": [
      "At the application layer (using TLS libraries on top of TCP)",
      "Inside the operating system kernel's IP forwarding engine",
      "Inside Layer-2 Ethernet switch firmware",
      "Inside UDP headers as an optional checksum extension"
    ],
    "answer": 0,
    "explanation": "Although named Transport Layer Security, TLS is implemented in the application layer (logically sitting between the application and TCP): apps invoke TLS libraries that encrypt/authenticate data and pass protected records to TCP."
  },
  {
    "id": 26,
    "section": 2,
    "topic": "HTTP Properties",
    "question": "Why is HTTP described as a 'stateless' protocol?",
    "options": [
      "HTTP responses never include status codes or header fields",
      "It runs over connectionless UDP rather than TCP",
      "Clients cannot request more than one object from the same server",
      "An HTTP server maintains no built-in memory of past requests from a client"
    ],
    "answer": 3,
    "explanation": "HTTP is stateless because the server does not retain state about previous client requests; each request is treated independently. Stateful features like logins and shopping carts are layered on top using cookies."
  },
  {
    "id": 27,
    "section": 2,
    "topic": "Persistent vs Non-Persistent HTTP",
    "question": "How does persistent HTTP (default in HTTP/1.1) improve over non-persistent HTTP when loading a webpage containing an HTML file and 10 embedded images on the same server?",
    "options": [
      "It eliminates the need for DNS resolution of the server's hostname",
      "It reuses a single TCP connection to transfer multiple objects, avoiding repeated TCP handshake overhead",
      "It compresses every image into a single Ethernet frame",
      "It sends all objects over UDP to avoid TCP acknowledgements"
    ],
    "answer": 1,
    "explanation": "Non-persistent HTTP opens and closes a separate TCP connection for each object. Persistent HTTP keeps one TCP connection open to fetch multiple objects sequentially or pipelined, cutting connection-setup latency and overhead."
  },
  {
    "id": 28,
    "section": 2,
    "topic": "HTTP Methods",
    "question": "How does an HTTP POST request typically differ from an HTTP GET request when submitting form input to a web server?",
    "options": [
      "GET uses TCP port 443, whereas POST uses UDP port 80",
      "GET places form data in the message entity body, while POST appends it after '?' in the URL",
      "POST carries user form input in the HTTP request's entity body, whereas GET embeds parameters in the URL query string after '?'",
      "POST returns only response headers without a body, whereas GET returns the full object"
    ],
    "answer": 2,
    "explanation": "POST sends user input (such as login forms) in the HTTP entity body, while GET appends parameters to the URL after '?'. HEAD requests only headers without the response body, and PUT uploads/replaces a resource at the specified URL."
  },
  {
    "id": 29,
    "section": 2,
    "topic": "HTTP Message Format",
    "question": "In an ASCII HTTP/1.1 request or response message, what marks the end of the header lines and the start of the optional entity body?",
    "options": [
      "A blank line consisting solely of a carriage return and line feed (\\r\\n)",
      "A TCP FIN flag",
      "A semicolon followed by a null byte",
      "The string END_HEADER"
    ],
    "answer": 0,
    "explanation": "Each HTTP header line ends with \\r\\n, and an empty line (\\r\\n by itself) terminates the header section so the receiver knows where the entity body begins."
  },
  {
    "id": 30,
    "section": 2,
    "topic": "HTTP Status Codes",
    "question": "Which HTTP response status code indicates that the requested object has been permanently relocated and its new URL appears in the Location header?",
    "options": [
      "301 Moved Permanently",
      "505 HTTP Version Not Supported",
      "200 OK",
      "404 Not Found",
      "400 Bad Request"
    ],
    "answer": 0,
    "explanation": "301 Moved Permanently tells the client the resource moved permanently and supplies the new URL in the Location: header. 200 means success, 400 is malformed request, 404 is missing resource, and 505 is unsupported HTTP version."
  },
  {
    "id": 31,
    "section": 2,
    "topic": "HTTP Headers & Wireshark",
    "question": "In a Wireshark capture of an HTTP/1.1 response, which header tells the browser how many bytes of payload body follow the headers, and which header indicates when the file was last updated on the server?",
    "options": [
      "Accept-Language and User-Agent",
      "Connection and Host",
      "ETag and Accept-Encoding",
      "Content-Length and Last-Modified"
    ],
    "answer": 3,
    "explanation": "Content-Length specifies the byte length of the response entity body, while Last-Modified records the timestamp when the object was last changed at the origin server (used for caching/conditional requests)."
  },
  {
    "id": 32,
    "section": 2,
    "topic": "HTTP Basic Auth Security",
    "question": "A user accesses a password-protected page over plain HTTP (port 80) and enters a username and password. When the traffic is captured in Wireshark, what is observed?",
    "options": [
      "The password is sent over UDP port 53 instead of TCP port 80",
      "The first GET fails with an authentication challenge, and the subsequent HTTP request carries the credentials visibly in the Authorization header",
      "Wireshark hides the Authorization header unless the server's private key is loaded",
      "The credentials are automatically encrypted by TCP so Wireshark shows only random bytes"
    ],
    "answer": 1,
    "explanation": "Plain HTTP uses no encryption; HTTP Basic Authentication only Base64-encodes 'username:password' inside the Authorization header (which Wireshark decodes directly in cleartext). Protecting web credentials requires HTTPS (HTTP over TLS)."
  },
  {
    "id": 33,
    "section": 2,
    "topic": "HTTP Cookies",
    "question": "Which set accurately lists the four components that enable HTTP cookies to maintain user state?",
    "options": [
      "Set-Cookie header in HTTP response, Cookie header in subsequent HTTP requests, cookie file managed by the user's browser, and a back-end database at the website",
      "Proxy server, CDN manifest, email mailbox, and SMTP queue",
      "HTTP POST body, TLS certificate, router NAT table, and ARP cache",
      "TCP sequence number, IP TTL, browser bookmark file, and DNS cache"
    ],
    "answer": 0,
    "explanation": "Cookies work via four coordinated pieces: (1) a Set-Cookie header from the server, (2) a cookie file stored by the browser, (3) a Cookie header attached to future requests to that site, and (4) a server-side database mapping the cookie ID to user state."
  },
  {
    "id": 34,
    "section": 2,
    "topic": "Web Caches",
    "question": "When a browser is configured to use a local institutional Web cache (proxy server), what happens on a cache miss?",
    "options": [
      "The cache opens a connection to the origin server, retrieves the object, stores a local copy, and forwards the object to the client",
      "The cache returns 404 Not Found and the browser retries later",
      "The origin server pushes all of its files to the cache ahead of time",
      "The browser bypasses the cache and queries the root DNS server directly"
    ],
    "answer": 0,
    "explanation": "A Web cache acts as both a server (to the client) and a client (to the origin server). On a cache miss, it fetches the requested object from the origin server, caches a copy locally, and returns it to the requesting browser."
  },
  {
    "id": 35,
    "section": 2,
    "topic": "Email Architecture",
    "question": "Which protocol is used to push email from a sender's mail server to a recipient's mail server, and which protocol is commonly used by a user agent to retrieve and organize messages stored on a mail server?",
    "options": [
      "DNS pushes messages between mail servers; FTP retrieves them",
      "SMTP pushes messages to and between mail servers (over TCP port 25); IMAP retrieves and manages messages/folders on the receiver's mail server",
      "IMAP pushes between mail servers; SMTP retrieves messages to the user agent",
      "HTTP pushes between mail servers; UDP retrieves messages to the user agent"
    ],
    "answer": 1,
    "explanation": "SMTP (Simple Mail Transfer Protocol) is a push protocol over TCP (port 25) used to send mail to/between mail servers. Because SMTP cannot pull mail from a server, a mail access protocol such as IMAP (or HTTP for webmail) is used to retrieve messages."
  },
  {
    "id": 36,
    "section": 2,
    "topic": "SMTP Commands",
    "question": "During an SMTP dialogue, after the client issues the DATA command and receives '354 Enter mail', how does the client signal the end of the email message body?",
    "options": [
      "By sending Content-Length: 0",
      "By immediately closing the TCP socket with RST",
      "By sending a line containing only a single period (.)",
      "By typing END_DATA followed by two spaces"
    ],
    "answer": 2,
    "explanation": "In SMTP, the client marks the end of the DATA message body with a single period on a line by itself (\\r\\n.\\r\\n), after which the server responds with '250 Message accepted for delivery'."
  },
  {
    "id": 37,
    "section": 2,
    "topic": "DNS Design",
    "question": "Why is the Domain Name System (DNS) implemented as a distributed, hierarchical database rather than a single centralized server?",
    "options": [
      "Centralized servers cannot listen on UDP port 53",
      "Hierarchical DNS completely eliminates the need for caching",
      "IP addresses are too long to fit in a single relational database",
      "A single server would create a single point of failure, suffer overwhelming traffic volume, sit far from many clients, and be a maintenance bottleneck"
    ],
    "answer": 3,
    "explanation": "A centralized DNS server does not scale: it introduces a single point of failure, massive query volume, high latency for distant users, and unmanageable global updates. DNS instead uses Root, TLD, and Authoritative servers plus caching."
  },
  {
    "id": 38,
    "section": 2,
    "topic": "DNS Hierarchy",
    "question": "In the DNS server hierarchy, which tier directly knows the authoritative name servers for domains like example.org or univ.edu?",
    "options": [
      "DHCP servers co-located on home routers",
      "Top-Level Domain (TLD) DNS servers (such as .org and .edu servers)",
      "Root DNS servers directly store every domain's IP address",
      "Local ISP caching resolvers only"
    ],
    "answer": 1,
    "explanation": "Root servers refer queries to TLD servers (.com, .org, .edu, country TLDs like .ca). TLD servers store NS/A referrals pointing to each organization's authoritative DNS servers."
  },
  {
    "id": 39,
    "section": 2,
    "topic": "Iterative vs Recursive DNS",
    "question": "How does an iterative DNS query differ from a recursive DNS query?",
    "options": [
      "In an iterative query, a contacted server that does not know the answer replies with the address of the next server to ask; in a recursive query, the contacted server takes responsibility for resolving the name on the requester's behalf",
      "In an iterative query, the contacted server resolves the entire name itself before replying; in a recursive query, it returns a referral to the next server",
      "Iterative queries bypass authoritative servers, while recursive queries bypass local DNS servers",
      "Iterative queries always use TCP, while recursive queries always use ICMP"
    ],
    "answer": 0,
    "explanation": "In practice, the host sends a recursive query to its local DNS server, which then typically performs iterative queries up the hierarchy (Root -> TLD -> Authoritative) so upper-level servers aren't overloaded with recursion state."
  },
  {
    "id": 40,
    "section": 2,
    "topic": "DNS Resource Records",
    "question": "Which DNS resource record type maps a domain name to the hostname of its mail server, and which type maps an alias hostname to its canonical (real) hostname?",
    "options": [
      "MX for mail server; CNAME for canonical alias",
      "A for mail server; NS for canonical alias",
      "NS for mail server; A for canonical alias",
      "SOA for mail server; AAAA for canonical alias",
      "CNAME for mail server; MX for canonical alias"
    ],
    "answer": 0,
    "explanation": "MX (Mail Exchanger) maps a domain to its SMTP mail server hostname, CNAME maps an alias to its canonical hostname, NS identifies an authoritative name server, A maps a hostname to an IPv4 address, and AAAA maps to an IPv6 address."
  },
  {
    "id": 41,
    "section": 2,
    "topic": "DNS Caching & nslookup",
    "question": "You run `nslookup -type=mx example.edu` without specifying a DNS server, and the output says 'Non-authoritative answer'. Why?",
    "options": [
      "The command failed because MX records cannot be queried with nslookup",
      "The domain example.edu does not have any mail servers configured",
      "DNSSEC rejected the signature on the MX record",
      "The reply was returned by your local DNS resolver (often from cache or recursion) rather than directly from example.edu's own authoritative DNS server"
    ],
    "answer": 3,
    "explanation": "When no server is specified, nslookup queries your configured local DNS resolver. Answers returned by a caching/recursive resolver (rather than directly from the zone's authoritative name server) are flagged as non-authoritative."
  },
  {
    "id": 42,
    "section": 2,
    "topic": "DNS Transport & Wireshark",
    "question": "When a browser resolves a website hostname and you filter for `dns` in Wireshark, what transport protocol and port numbers are typically seen in the DNS query packet?",
    "options": [
      "ICMP with type 8 and code 0",
      "UDP with source port 80 and destination port 80",
      "UDP with a random ephemeral source port and destination port 53",
      "TCP with source port 53 and destination port 80"
    ],
    "answer": 2,
    "explanation": "Standard DNS queries are carried over UDP to destination port 53, using a randomly chosen ephemeral source port at the client (which also matches the 16-bit DNS transaction ID to pair queries with replies)."
  },
  {
    "id": 43,
    "section": 2,
    "topic": "DNS Record Insertion",
    "question": "A startup registers `newcloud.com` and runs its own authoritative server `ns1.newcloud.com` at IP `198.51.100.10`. Which two records must the registrar insert into the `.com` TLD server?",
    "options": [
      "A CNAME record pointing `.com` to `newcloud.com` and an AAAA record for root",
      "An NS record `(newcloud.com, ns1.newcloud.com, NS)` and a glue A record `(ns1.newcloud.com, 198.51.100.10, A)`",
      "A Set-Cookie header and an HTTP 301 redirect",
      "An A record for `www.newcloud.com` and an MX record for `newcloud.com`"
    ],
    "answer": 1,
    "explanation": "The TLD server needs the NS record naming the domain's authoritative server plus the corresponding A (glue) record giving that authoritative server's IP address. The startup then places its own `www` (A) and mail (MX) records on `ns1.newcloud.com`."
  },
  {
    "id": 44,
    "section": 2,
    "topic": "DNS Security",
    "question": "What is DNS cache poisoning, and what protocol extension was designed to provide cryptographic authentication of DNS replies?",
    "options": [
      "Deleting expired TTL entries from a local resolver; mitigated by IMAP",
      "Exhausting ephemeral client ports during TCP handshakes; mitigated by NAT",
      "Injecting forged hostname-to-IP mappings into a DNS resolver's cache to redirect users; mitigated by DNSSEC",
      "Flooding port 80 with HTTP GETs; prevented by HTTP/1.1"
    ],
    "answer": 2,
    "explanation": "In DNS cache poisoning (DNS spoofing), an attacker feeds bogus DNS replies into a resolver's cache so future users are sent to malicious IPs. DNSSEC (RFC 4033) adds cryptographic authentication to DNS records."
  },
  {
    "id": 45,
    "section": 3,
    "topic": "File Distribution Math",
    "question": "A server with upload rate u_s = 40 Mbps distributes a file of size F = 12 Gbits (12,000 Mbits) to N = 100 peers. Each peer has download rate d_i = 10 Mbps and upload rate u_i = 2 Mbps. What is the minimum distribution time using Client-Server versus P2P?",
    "options": [
      "Client-Server: 30,000 s; P2P: 1,200 s",
      "Client-Server: 5,000 s; P2P: 5,000 s",
      "Client-Server: 1,200 s; P2P: 300 s",
      "Client-Server: 30,000 s; P2P: 5,000 s"
    ],
    "answer": 3,
    "explanation": "Client-Server: D_cs = max(N*F/u_s, F/d_min) = max(100*12000/40, 12000/10) = max(30,000, 1,200) = 30,000 s. P2P: D_p2p = max(F/u_s, F/d_min, N*F/(u_s + sum(u_i))) = max(300, 1,200, 1,200,000 / (40 + 200)) = max(300, 1,200, 5,000) = 5,000 s."
  },
  {
    "id": 46,
    "section": 3,
    "topic": "P2P Self-Scalability",
    "question": "Why does P2P file distribution scale dramatically better than client-server as the number of requesting hosts N grows large?",
    "options": [
      "P2P servers always have infinite upload bandwidth",
      "P2P compresses files by a factor of N before transmitting",
      "P2P removes the need for any host to upload data",
      "Every new peer adds both demand and upload capacity, keeping aggregate upload bandwidth growing with N"
    ],
    "answer": 3,
    "explanation": "In client-server, N*F/u_s grows linearly with N without bound. In P2P, each peer redistributes chunks it receives, so the denominator (u_s + sum of peer upload rates) grows alongside N, giving self-scalability."
  },
  {
    "id": 47,
    "section": 3,
    "topic": "BitTorrent Fundamentals",
    "question": "In BitTorrent, what is the role of the tracker, and what chunk-selection strategy does a peer use when requesting missing 256 KB chunks?",
    "options": [
      "The tracker stores the entire file; peers request chunks strictly in sequential order",
      "The tracker maintains the list of peers participating in the torrent; peers request missing chunks using a rarest-first policy",
      "The tracker encrypts chunks with RSA; peers request the most common chunks first",
      "The tracker assigns IP addresses via DHCP; peers broadcast requests to all hosts on the Internet"
    ],
    "answer": 1,
    "explanation": "A BitTorrent tracker helps joining peers discover active peers in the torrent (it does not serve the file chunks). Peers query neighbors' chunk lists and request the rarest chunks first so rare pieces replicate quickly across the swarm."
  },
  {
    "id": 48,
    "section": 3,
    "topic": "BitTorrent Tit-for-Tat",
    "question": "How does BitTorrent's tit-for-tat mechanism discourage free-riding while still letting newly joined peers discover trading partners?",
    "options": [
      "It requires every peer to pay the tracker before downloading",
      "It permanently blocks any peer with zero chunks",
      "It restricts all uploads to TCP port 80",
      "A peer uploads to the top 4 peers sending it chunks at the highest rate (re-evaluated every 10 s), and optimistically unchokes a random peer every 30 s"
    ],
    "answer": 3,
    "explanation": "BitTorrent rewards reciprocity by unchoking the top 4 highest-rate uploaders (recomputed every 10 seconds) and choking others. Every 30 seconds, optimistic unchoking picks a random peer so newcomers can get chunks and potentially enter the top 4."
  },
  {
    "id": 49,
    "section": 3,
    "topic": "Video Coding",
    "question": "What is the difference between spatial coding and temporal coding in video compression?",
    "options": [
      "Spatial coding compresses audio tracks; temporal coding compresses subtitles",
      "Spatial coding removes packets during congestion; temporal coding reorders them",
      "Spatial coding exploits redundancy within a single image frame; temporal coding exploits redundancy across consecutive frames by encoding differences",
      "Spatial coding uses constant bit rate (CBR); temporal coding can only use UDP"
    ],
    "answer": 2,
    "explanation": "Spatial coding reduces bits within one frame (e.g., encoding a run of identical pixel colors once), while temporal coding sends only differences between consecutive frames (e.g., frame i+1 relative to frame i)."
  },
  {
    "id": 50,
    "section": 3,
    "topic": "Video Streaming & Jitter",
    "question": "Why does a streaming video player buffer several seconds of received video before beginning playback (client playout delay)?",
    "options": [
      "To convert VBR video into static JPEG files",
      "To absorb variable network delays (delay jitter) so the continuous playout constraint can be maintained without stalling",
      "Because TCP forbids sending data until the entire movie has finished downloading",
      "To let the DNS server re-resolve the video URL every second"
    ],
    "answer": 1,
    "explanation": "Once playback starts, video frames must be rendered at their original constant rate (continuous playout constraint). Client-side buffering and initial playout delay smooth out network delay jitter so brief slowdowns don't cause playback stalls."
  },
  {
    "id": 51,
    "section": 3,
    "topic": "DASH Streaming",
    "question": "In DASH (Dynamic, Adaptive Streaming over HTTP), which component decides when to fetch the next chunk and which bitrate version to request?",
    "options": [
      "The origin server's TCP congestion window alone",
      "Core Internet routers using OSPF link metrics",
      "The local DNS resolver",
      "The streaming client, after consulting the server's manifest file and measuring its available bandwidth"
    ],
    "answer": 3,
    "explanation": "DASH stores each video chunk encoded at multiple bitrates along with a manifest file listing chunk URLs. Intelligence resides at the client, which measures bandwidth and chooses when, what bitrate, and which server URL to request next."
  },
  {
    "id": 52,
    "section": 3,
    "topic": "CDN Deployment Strategies",
    "question": "How do the 'Enter Deep' and 'Bring Home' CDN placement philosophies differ?",
    "options": [
      "'Enter Deep' places one mega-server at the origin, whereas 'Bring Home' stores video on user smartphones",
      "'Enter Deep' caches DNS only, whereas 'Bring Home' caches only HTML text",
      "'Enter Deep' deploys many small server clusters inside access ISPs close to users, whereas 'Bring Home' places fewer, larger clusters at IXPs near access networks",
      "'Enter Deep' uses UDP exclusively, whereas 'Bring Home' uses SMTP"
    ],
    "answer": 2,
    "explanation": "'Enter Deep' (e.g., Akamai) pushes servers deep into hundreds/thousands of access networks to minimize delay and hops to end users. 'Bring Home' (e.g., Limelight) installs fewer, larger clusters in IXPs close to access ISPs for easier management."
  },
  {
    "id": 53,
    "section": 3,
    "topic": "CDN Redirection via DNS",
    "question": "When a video provider hosts its content on a third-party CDN, how is a viewer's browser typically directed to a nearby CDN server?",
    "options": [
      "The content provider's authoritative DNS returns a CNAME pointing to the CDN's domain, and the CDN's authoritative DNS returns the IP address of a nearby CDN node",
      "The viewer's ISP intercepts the TCP handshake and rewrites the HTML page",
      "The video is broadcast to every host via Ethernet ARP",
      "The viewer manually edits their router's BGP table"
    ],
    "answer": 0,
    "explanation": "When resolving the video URL hostname, the content provider's authoritative DNS responds with a CNAME record pointing into the CDN's domain. The CDN's authoritative DNS then resolves that name to the IP of an optimal nearby edge server."
  },
  {
    "id": 54,
    "section": 3,
    "topic": "Socket Abstraction",
    "question": "In network programming, what best describes a socket?",
    "options": [
      "The software interface ('door') between an application process and the OS-controlled transport layer",
      "A routing protocol that computes shortest paths between autonomous systems",
      "A 48-bit hardware address burned into a Wi-Fi chipset",
      "A physical RJ-45 jack on a network interface card"
    ],
    "answer": 0,
    "explanation": "A socket is the programming interface between an application process (controlled by the app developer) and the end-to-end transport protocol stack (controlled by the OS)."
  },
  {
    "id": 55,
    "section": 3,
    "topic": "UDP vs TCP Sockets",
    "question": "In Python's `socket` module, how do you create a UDP socket versus a TCP socket over IPv4?",
    "options": [
      "UDP: `socket(AF_UNIX, SOCK_RAW)`; TCP: `socket(AF_INET, SOCK_DGRAM)`",
      "UDP: `socket(AF_INET, SOCK_DGRAM)`; TCP: `socket(AF_INET, SOCK_STREAM)`",
      "UDP: `socket(AF_INET, SOCK_STREAM)`; TCP: `socket(AF_INET, SOCK_DGRAM)`",
      "Both UDP and TCP use `socket(AF_INET, SOCK_STREAM)` and differ only in port number"
    ],
    "answer": 1,
    "explanation": "`AF_INET` specifies IPv4. `SOCK_DGRAM` creates a connectionless UDP datagram socket, while `SOCK_STREAM` creates a connection-oriented reliable TCP byte-stream socket."
  },
  {
    "id": 56,
    "section": 3,
    "topic": "UDP Socket Calls",
    "question": "Why does a UDP client pass the server's `(IP, port)` tuple in every `sendto()` call, whereas a connected TCP client simply calls `send()`?",
    "options": [
      "UDP sockets cannot bind to port numbers above 1024",
      "Python's TCP `send()` automatically broadcasts to all hosts on the subnet",
      "UDP is connectionless, so no handshake establishes a fixed peer endpoint and each datagram must carry its destination address explicitly",
      "TCP sockets do not use IP addresses at all"
    ],
    "answer": 2,
    "explanation": "Because UDP has no connection setup, each datagram is handled independently and the sender must attach the destination `(IP, port)` on every `sendto()`. Similarly, the receiver calls `recvfrom()` to learn the sender's address."
  },
  {
    "id": 57,
    "section": 3,
    "topic": "TCP Server Call Order",
    "question": "What is the correct sequence of Python socket method calls to start a TCP server and accept an incoming client connection?",
    "options": [
      "`socket()` -> `connect()` -> `listen()` -> `bind()`",
      "`socket()` -> `bind()` -> `listen()` -> `accept()`",
      "`bind()` -> `socket()` -> `sendto()` -> `accept()`",
      "`socket()` -> `accept()` -> `bind()` -> `listen()`"
    ],
    "answer": 1,
    "explanation": "A TCP server creates a welcoming socket with `socket()`, binds it to a local interface/port with `bind()`, marks it ready to accept incoming connections with `listen()`, and waits for a client handshake with `accept()`."
  },
  {
    "id": 58,
    "section": 3,
    "topic": "TCP Welcoming vs Connection Socket",
    "question": "When a TCP server calls `connectionSocket, addr = serverSocket.accept()`, why should the server close `connectionSocket`—and NOT `serverSocket`—when that client disconnects?",
    "options": [
      "`serverSocket` is the welcoming socket listening for future clients, whereas `connectionSocket` is the dedicated socket created for that single client's session",
      "Closing `connectionSocket` automatically shuts down the server OS",
      "`serverSocket` only handles UDP traffic",
      "`serverSocket` belongs to the client process and cannot be closed by the server"
    ],
    "answer": 0,
    "explanation": "`serverSocket` stays open to listen for and accept new incoming TCP connections. Each call to `accept()` returns a separate `connectionSocket` tied to one client's 4-tuple, which is closed once that client finishes."
  },
  {
    "id": 59,
    "section": 3,
    "topic": "Multi-Client TCP Server",
    "question": "Why does a multi-client TCP chat server spawn a separate worker thread per connected client (e.g., via Python's `threading` module)?",
    "options": [
      "Because each thread creates a separate physical Ethernet adapter",
      "Because Python forbids calling `send()` from the main thread",
      "Because a single TCP port can only ever serve one client unless separate threads change the server's IP address",
      "Because blocking `recv()` calls for one client would otherwise freeze the server and prevent it from simultaneously receiving messages from or accepting other clients"
    ],
    "answer": 3,
    "explanation": "In a straightforward blocking-socket server, calling `recv()` on one client blocks until data arrives. Giving each accepted `connectionSocket` its own thread lets the server concurrently handle many active clients while the main thread continues accepting new connections."
  },
  {
    "id": 60,
    "section": 3,
    "topic": "Chat Server Architecture",
    "question": "In a centralized client-server multi-user TCP chat room, when Client A sends a chat message, how do Clients B and C receive it?",
    "options": [
      "Client A opens direct TCP connections to Clients B and C and sends the message peer-to-peer",
      "Client A sends an ARP broadcast frame containing the chat text",
      "The server writes the message into the local DNS cache for Clients B and C to query",
      "Client A sends the message over its TCP socket to the server, and the server forwards it over the respective connection sockets of all other connected clients"
    ],
    "answer": 3,
    "explanation": "In a centralized client-server chat architecture, clients never connect directly to each other; all messages go to the server, which relays (broadcasts) each message to every other active client socket."
  },
  {
    "id": 61,
    "section": 3,
    "topic": "Client Concurrency",
    "question": "In a terminal-based TCP chat client that must continuously listen for incoming messages from other users while also waiting for local keyboard input, what design avoids blocking incoming chat messages while the user is typing?",
    "options": [
      "Close and reopen the TCP connection after every character typed",
      "Use UDP port 53 for keyboard input",
      "Call `listen()` and `accept()` inside the client before reading input",
      "Run a dedicated receiver thread calling `recv()` while the main thread reads keyboard input and calls `send()`"
    ],
    "answer": 3,
    "explanation": "Since `input()` blocks waiting for the user and `recv()` blocks waiting for the network, separating them into concurrent threads (or non-blocking I/O) allows real-time display of incoming messages while the user types."
  },
  {
    "id": 62,
    "section": 3,
    "topic": "Graceful Disconnect Handling",
    "question": "In a multi-client TCP chat server, what happens on the server's `connectionSocket.recv(1024)` call when a remote client gracefully closes its TCP socket, and how should the server respond?",
    "options": [
      "`recv()` automatically deletes the user's username from every other client's screen",
      "`recv()` returns an empty byte string `b''`; the server should remove the client from its active list, notify remaining users, and close `connectionSocket`",
      "`recv()` returns the string `'FIN'`; the server must restart its welcoming socket",
      "`recv()` returns `None` forever and leaves the thread alive permanently"
    ],
    "answer": 1,
    "explanation": "In Python TCP sockets, `recv()` returns `b''` (0 bytes) when the peer cleanly closes the connection. The server must remove that client's socket/username from its shared structures, broadcast a leave notification, close the socket, and exit that client's thread cleanly."
  },
  {
    "id": 63,
    "section": 4,
    "topic": "Transport Layer Role",
    "question": "How does the logical communication provided by the Transport layer differ from that provided by the Network layer?",
    "options": [
      "The Transport layer routes packets between intermediate routers, while the Network layer runs only inside web browsers",
      "The Transport layer handles MAC addressing on a LAN, while the Network layer handles TCP ports",
      "The Transport layer encodes bits into voltage levels, while the Network layer encrypts application messages",
      "The Transport layer provides logical communication between application processes running on different hosts, while the Network layer provides logical communication between hosts"
    ],
    "answer": 3,
    "explanation": "The Network layer (IP) delivers datagrams between hosts, whereas the Transport layer (TCP/UDP) extends that service to deliver segments between specific application processes running on those hosts (and executes only in end systems)."
  },
  {
    "id": 64,
    "section": 4,
    "topic": "UDP Demultiplexing",
    "question": "Two clients at different IP addresses (`192.0.2.10` port `51000` and `198.51.100.25` port `62000`) both send UDP datagrams to a server at `203.0.113.5` port `53`. How does the server demultiplex these segments?",
    "options": [
      "It directs both segments to the same UDP socket bound to destination port 53, because UDP demultiplexing uses only the destination port (and destination IP)",
      "It creates two separate UDP sockets, one for each client 4-tuple",
      "It drops the second datagram because UDP supports only one client per port",
      "It initiates a 3-way handshake with each client before choosing a socket"
    ],
    "answer": 0,
    "explanation": "UDP sockets are identified by a 2-tuple (destination IP, destination port). Segments arriving with the same destination port—even from different source IPs or source ports—are delivered to the exact same UDP socket."
  },
  {
    "id": 65,
    "section": 4,
    "topic": "TCP Demultiplexing",
    "question": "A web server at `203.0.113.8` port `80` simultaneously handles two separate browser tabs from the SAME client host `198.51.100.4` (using client source ports `49152` and `49153`). Which fields allow the server's TCP layer to deliver each segment to its distinct connection socket?",
    "options": [
      "The full 4-tuple: source IP, source port, destination IP, and destination port",
      "Source IP address and destination IP address only",
      "The Ethernet source MAC address and IP TTL field",
      "Destination port number only"
    ],
    "answer": 0,
    "explanation": "TCP demultiplexes incoming segments using the 4-tuple `(source IP, source port, destination IP, destination port)`. Even when two connections come from the same client IP to port 80, their distinct source ports (`49152` vs `49153`) map them to separate sockets."
  },
  {
    "id": 66,
    "section": 4,
    "topic": "Why UDP Exists",
    "question": "Why do applications such as DNS, SNMP, real-time voice, and HTTP/3 often choose UDP instead of TCP?",
    "options": [
      "UDP automatically encrypts payloads using AES-128",
      "UDP packets are given strict hardware priority over TCP packets in all Internet routers",
      "UDP avoids connection-establishment RTT delay, keeps no connection state, uses a small 8-byte header, and imposes no congestion-control throttling",
      "UDP guarantees zero packet loss and in-order delivery"
    ],
    "answer": 2,
    "explanation": "UDP is a lightweight 'no-frills' transport protocol with an 8-byte header, zero handshake latency, no per-connection state, and no congestion control—ideal for quick request-reply (DNS), rate-sensitive media, or custom app-layer reliability/congestion control (HTTP/3)."
  },
  {
    "id": 67,
    "section": 4,
    "topic": "UDP Header Structure",
    "question": "Which four fields make up the entire 8-byte UDP header?",
    "options": [
      "Source port, destination port, sequence number, and receive window",
      "Source IP, destination IP, TTL, and protocol",
      "Source port, destination port, length, and checksum",
      "Source port, destination port, SYN flag, and ACK number"
    ],
    "answer": 2,
    "explanation": "The UDP header contains exactly four 16-bit (2-byte) fields—8 bytes total: source port, destination port, length (in bytes of header + payload), and checksum."
  },
  {
    "id": 68,
    "section": 4,
    "topic": "UDP Checksum",
    "question": "If a receiver computes the 1's-complement UDP checksum over a received segment and it matches the checksum field in the header, what can the receiver conclude?",
    "options": [
      "The sender's identity has been cryptographically authenticated",
      "The segment is guaranteed to have arrived in order without any prior lost segments",
      "No error was detected, though rare compensating bit flips could still go undetected",
      "It is mathematically impossible for any bit errors to have occurred in transit"
    ],
    "answer": 2,
    "explanation": "A checksum mismatch guarantees an error occurred, but a match only means no error was detected—two bit errors that cancel out in the 1's-complement sum can still produce the same checksum."
  },
  {
    "id": 69,
    "section": 4,
    "topic": "TCP Properties",
    "question": "Which combination accurately characterizes TCP?",
    "options": [
      "Point-to-multipoint broadcast with fixed-rate bandwidth reservation",
      "Unidirectional, stateless, best-effort packet delivery without handshaking",
      "Connectionless, multicast, unreliable message-boundary datagrams",
      "Point-to-point, full-duplex, connection-oriented, reliable in-order byte stream with flow and congestion control"
    ],
    "answer": 3,
    "explanation": "TCP connects exactly one sender and one receiver (point-to-point) in full-duplex mode, providing a reliable, in-order byte stream (no message boundaries) with connection setup, flow control, and congestion control."
  },
  {
    "id": 70,
    "section": 4,
    "topic": "TCP Sequence Numbers",
    "question": "Host A sends a TCP segment to Host B with `Seq = 1200` carrying `350` bytes of application payload. Assuming no other bytes are sent in between, what sequence number will Host A place in its next data segment?",
    "options": [
      "1201",
      "1350",
      "1550",
      "1551"
    ],
    "answer": 2,
    "explanation": "TCP sequence numbers count bytes in the byte stream, not segments. The current segment carries bytes 1200 through 1549 (350 bytes total), so the next segment starts at byte `1200 + 350 = 1550`."
  },
  {
    "id": 71,
    "section": 4,
    "topic": "TCP Sequence & ACK Echo",
    "question": "In an interactive Telnet-like TCP session, Host A sends `Seq = 210, ACK = 500` with 1 byte of data (`'X'`). Host B receives it and immediately echoes `'X'` back in a single segment. What `Seq` and `ACK` numbers does Host B put in its reply?",
    "options": [
      "Seq = 501, ACK = 210",
      "Seq = 211, ACK = 501",
      "Seq = 500, ACK = 211",
      "Seq = 500, ACK = 210"
    ],
    "answer": 2,
    "explanation": "Host A's `ACK = 500` tells Host B that the next byte expected from B is 500, so B sets `Seq = 500`. Since B received byte 210 from A, the next byte B expects from A is `210 + 1 = 211`, so B sets `ACK = 211`."
  },
  {
    "id": 72,
    "section": 4,
    "topic": "TCP Cumulative ACKs",
    "question": "Host A sends two back-to-back TCP segments: Segment 1 (`Seq = 500`, 100 bytes) and Segment 2 (`Seq = 600`, 150 bytes). Both arrive intact at Host B, and Host B sends `ACK = 600` (which is lost in the network) followed by `ACK = 750` (which reaches Host A before any timeout). What does Host A do?",
    "options": [
      "Retransmits Segment 1 immediately because `ACK = 600` was lost",
      "Closes the TCP connection due to an unexpected ACK jump",
      "Does not retransmit Segment 1, because TCP ACKs are cumulative and `ACK = 750` confirms receipt of all bytes up through 749",
      "Retransmits both Segment 1 and Segment 2"
    ],
    "answer": 2,
    "explanation": "Because TCP uses cumulative acknowledgements, `ACK = 750` informs Host A that every byte strictly before 750 (both Segment 1 and Segment 2) arrived safely, covering for the earlier lost `ACK = 600`."
  },
  {
    "id": 73,
    "section": 4,
    "topic": "TCP RTT Estimation",
    "question": "A TCP connection currently has `EstimatedRTT = 100 ms` and `DevRTT = 10 ms`. A new measurement gives `SampleRTT = 140 ms`. Using standard parameters `alpha = 0.125` and `beta = 0.25`, what are the updated `EstimatedRTT`, `DevRTT`, and `TimeoutInterval`?",
    "options": [
      "EstimatedRTT = 105 ms, DevRTT = 16.25 ms, TimeoutInterval = 170 ms",
      "EstimatedRTT = 120 ms, DevRTT = 15 ms, TimeoutInterval = 180 ms",
      "EstimatedRTT = 105 ms, DevRTT = 17.5 ms, TimeoutInterval = 175 ms",
      "EstimatedRTT = 110 ms, DevRTT = 15 ms, TimeoutInterval = 170 ms"
    ],
    "answer": 0,
    "explanation": "`EstimatedRTT = 0.875(100) + 0.125(140) = 87.5 + 17.5 = 105 ms`. Next, `DevRTT = 0.75(10) + 0.25|140 - 105| = 7.5 + 0.25(35) = 7.5 + 8.75 = 16.25 ms`. Finally, `TimeoutInterval = EstimatedRTT + 4 * DevRTT = 105 + 4(16.25) = 105 + 65 = 170 ms`."
  },
  {
    "id": 74,
    "section": 4,
    "topic": "Timeout Tradeoff",
    "question": "What happens if a TCP sender's `TimeoutInterval` is set too short versus too long?",
    "options": [
      "Too short shrinks the MSS; too long converts TCP into UDP",
      "Too short prevents the 3-way handshake; too long overflows the receiver's `rwnd`",
      "Too short causes premature timeouts and unnecessary retransmissions; too long causes sluggish reaction to actual segment loss",
      "Too short disables flow control; too long disables checksum verification"
    ],
    "answer": 2,
    "explanation": "If the timeout is shorter than normal RTT variations, packets still in flight trigger premature retransmissions (wasting bandwidth). If the timeout is much longer than RTT, the sender waits unnecessarily long before recovering from genuine loss."
  },
  {
    "id": 75,
    "section": 4,
    "topic": "TCP Receiver ACK Rules",
    "question": "According to RFC 5681 TCP ACK generation rules, what action does a TCP receiver take when an out-of-order segment arrives with a sequence number higher than expected (creating a gap)?",
    "options": [
      "Immediately sends a duplicate ACK indicating the sequence number of the next expected byte",
      "Sends a TCP RST segment to tear down the connection",
      "Sends an ACK acknowledging the newly arrived higher sequence number",
      "Waits up to 500 ms (delayed ACK) to see if the missing segment arrives"
    ],
    "answer": 0,
    "explanation": "When a gap is detected, the receiver immediately transmits a duplicate ACK naming the next expected (missing) byte. Three such duplicate ACKs let the sender detect loss early via Fast Retransmit without waiting for a timeout."
  },
  {
    "id": 76,
    "section": 4,
    "topic": "TCP Fast Retransmit",
    "question": "Why does TCP Fast Retransmit trigger a retransmission upon receiving 3 duplicate ACKs (4 total ACKs for the same sequence number)?",
    "options": [
      "Three duplicate ACKs mean the receiver closed its socket",
      "Three duplicate ACKs indicate that at least three subsequent segments arrived after a gap, strongly implying the missing segment was lost rather than merely reordered",
      "The receiver's buffer can only store three segments before crashing",
      "Each duplicate ACK represents one router hop that dropped the packet"
    ],
    "answer": 1,
    "explanation": "Seeing 3 duplicate ACKs for the same next-expected byte implies 3 later segments made it through while the earlier unACKed segment did not—making loss very likely and letting TCP resend the smallest unACKed segment before the timeout expires."
  },
  {
    "id": 77,
    "section": 4,
    "topic": "TCP Flow Control",
    "question": "How does TCP prevent a fast sender from overflowing the receiving application's socket receive buffer?",
    "options": [
      "By having the receiver advertise its remaining free buffer space (`rwnd`) in the TCP header of receiver-to-sender segments",
      "By dropping every second segment at the sending host before transmission",
      "By halving `cwnd` whenever the receiver's CPU usage exceeds 50%",
      "By requiring routers along the path to pause the sender with ICMP packets"
    ],
    "answer": 0,
    "explanation": "In TCP flow control, the receiver places its current free buffer space (`rwnd`) into the Receive Window header field. The sender keeps unacknowledged in-flight data below `rwnd`, guaranteeing the receiver's buffer will not overflow."
  },
  {
    "id": 78,
    "section": 4,
    "topic": "Flow Control vs Congestion Control",
    "question": "What is the fundamental distinction between TCP flow control and TCP congestion control?",
    "options": [
      "Flow control operates in UDP; congestion control operates in IP",
      "Flow control handles packet corruption; congestion control handles port demultiplexing",
      "Flow control uses `cwnd`; congestion control uses `rwnd`",
      "Flow control protects the receiver's buffer from being overwhelmed by one sender; congestion control protects intermediate network links/routers from too many sources sending too fast"
    ],
    "answer": 3,
    "explanation": "Flow control (`rwnd`) matches a single sender's rate to the receiving host's buffer consumption rate. Congestion control (`cwnd`) throttles senders to avoid overwhelming shared router buffers across the network."
  },
  {
    "id": 79,
    "section": 4,
    "topic": "TCP 3-Way Handshake",
    "question": "In a TCP 3-way handshake, the client sends `SYN=1, Seq=500` and the server chooses initial sequence number `y=900`. What header values appear in the server's SYN-ACK (step 2) and the client's final ACK (step 3)?",
    "options": [
      "Step 2: `SYN=0, ACK=1, Seq=901, ACKnum=501`; Step 3: `SYN=0, ACK=1, Seq=901, ACKnum=501`",
      "Step 2: `SYN=1, ACK=1, Seq=900, ACKnum=501`; Step 3: `SYN=0, ACK=1, Seq=501, ACKnum=901`",
      "Step 2: `SYN=1, ACK=1, Seq=500, ACKnum=900`; Step 3: `SYN=1, ACK=1, Seq=901, ACKnum=501`",
      "Step 2: `SYN=1, ACK=0, Seq=900, ACKnum=500`; Step 3: `SYN=0, ACK=1, Seq=500, ACKnum=900`"
    ],
    "answer": 1,
    "explanation": "Both SYN segments consume 1 sequence number logically. Thus the server replies with `SYN=1, ACK=1, Seq=y (900), ACKnum=x+1 (501)`, and the client completes the handshake with `SYN=0, ACK=1, Seq=501, ACKnum=y+1 (901)` (which may also carry initial client data)."
  },
  {
    "id": 80,
    "section": 4,
    "topic": "TCP Connection Teardown",
    "question": "When closing a TCP connection, why does the client enter a `TIMED_WAIT` state after sending the final ACK in response to the server's FIN?",
    "options": [
      "To keep sending additional HTTP GET requests after closing the socket",
      "To wait for DHCP to renew the client's IP address",
      "To allow time to retransmit the final ACK in case it is lost and the server retransmits its FIN",
      "To let intermediate routers flush their ARP tables"
    ],
    "answer": 2,
    "explanation": "If the client's final ACK to the server's FIN is lost, the server will retransmit FIN. Staying in `TIMED_WAIT` temporarily ensures the client can re-ACK that FIN rather than responding with an error or misrouting delayed packets to a new connection."
  },
  {
    "id": 81,
    "section": 4,
    "topic": "Congestion Control Approaches",
    "question": "How does classic end-to-end TCP congestion control differ from network-assisted congestion control (such as TCP ECN)?",
    "options": [
      "End-to-end TCP runs only over Wi-Fi; network-assisted control runs only over Ethernet",
      "End-to-end TCP receives explicit router rate assignments in every packet; network-assisted control ignores packet loss",
      "End-to-end TCP uses UDP headers; network-assisted control uses ICMP echo replies",
      "End-to-end TCP infers congestion indirectly from observed timeouts and duplicate ACKs without explicit router feedback, whereas network-assisted control lets routers explicitly mark/signal congestion"
    ],
    "answer": 3,
    "explanation": "In classic end-to-end congestion control, routers provide no explicit feedback—TCP infers congestion from packet loss (timeouts or triple duplicate ACKs). In network-assisted schemes like ECN, routers explicitly set congestion flags to warn endpoints before dropping packets."
  },
  {
    "id": 82,
    "section": 4,
    "topic": "TCP Slow Start",
    "question": "A new TCP connection starts in Slow Start with `cwnd = 1 MSS` and a very large `ssthresh` and `rwnd`. Assuming no packet loss occurs and every segment is acknowledged promptly, what is `cwnd` after 4 RTTs?",
    "options": [
      "32 MSS",
      "5 MSS",
      "16 MSS",
      "4 MSS",
      "8 MSS"
    ],
    "answer": 2,
    "explanation": "During Slow Start, `cwnd` increases by 1 MSS for each ACK received, effectively doubling every RTT: RTT 0 -> 1 MSS, RTT 1 -> 2 MSS, RTT 2 -> 4 MSS, RTT 3 -> 8 MSS, RTT 4 -> 16 MSS (`2^4 = 16`)."
  },
  {
    "id": 83,
    "section": 4,
    "topic": "TCP AIMD",
    "question": "During TCP's Congestion Avoidance (AIMD) phase, how does the sender adjust `cwnd` in the absence of loss versus upon detecting loss via triple duplicate ACKs (TCP Reno)?",
    "options": [
      "Doubles `cwnd` every RTT without loss; resets `cwnd` to 1 MSS on triple duplicate ACKs",
      "Increases `cwnd` by 1 byte per second; reduces `cwnd` by 1 MSS on loss",
      "Increases `cwnd` linearly by approximately 1 MSS per RTT without loss; cuts `cwnd` in half on triple duplicate ACKs",
      "Keeps `cwnd` constant regardless of ACKs or loss"
    ],
    "answer": 2,
    "explanation": "Additive Increase, Multiplicative Decrease (AIMD) probes bandwidth conservatively by adding ~1 MSS to `cwnd` per RTT and responds to congestion (3 duplicate ACKs in Reno) by multiplicatively halving `cwnd`."
  },
  {
    "id": 84,
    "section": 4,
    "topic": "TCP Reno vs Timeout",
    "question": "A TCP Reno connection reaches `cwnd = 32 MSS` when a **timeout** occurs. What are `ssthresh` and `cwnd` immediately after the timeout, and what will `cwnd` be 5 RTTs later (assuming no further loss)?",
    "options": [
      "Immediately: `ssthresh = 16, cwnd = 1`; 5 RTTs later: `cwnd = 17 MSS`",
      "Immediately: `ssthresh = 16, cwnd = 1`; 5 RTTs later: `cwnd = 32 MSS`",
      "Immediately: `ssthresh = 16, cwnd = 16`; 5 RTTs later: `cwnd = 21 MSS`",
      "Immediately: `ssthresh = 32, cwnd = 1`; 5 RTTs later: `cwnd = 16 MSS`"
    ],
    "answer": 0,
    "explanation": "On a timeout, `ssthresh` becomes `cwnd/2 = 16 MSS` and `cwnd` resets to `1 MSS`. In Slow Start: RTT1 -> 2, RTT2 -> 4, RTT3 -> 8, RTT4 -> 16 (reaches `ssthresh`, switching to Congestion Avoidance). In RTT5, linear growth adds 1 MSS -> `17 MSS`."
  },
  {
    "id": 85,
    "section": 4,
    "topic": "TCP Reno Triple Dup ACK",
    "question": "Why does TCP Reno cut `cwnd` in half on 3 duplicate ACKs rather than resetting `cwnd` all the way down to 1 MSS as it does on a timeout?",
    "options": [
      "Because resetting to 1 MSS is impossible once `cwnd` exceeds 10 MSS",
      "Because 3 duplicate ACKs only occur on wired Ethernet links",
      "Because duplicate ACKs mean no packet was actually lost",
      "Because receiving 3 duplicate ACKs proves the network is still successfully delivering segments, indicating milder congestion than a complete timeout"
    ],
    "answer": 3,
    "explanation": "A timeout implies no ACKs arrived in time (severe congestion), warranting a reset to `1 MSS`. Triple duplicate ACKs show that subsequent segments are still getting through to the receiver, so halving `cwnd` and growing linearly suffices."
  },
  {
    "id": 86,
    "section": 4,
    "topic": "TCP In-Flight Constraint",
    "question": "For a TCP sender tracking `LastByteSent` and `LastByteAcked`, what inequality enforces the combined flow-control and congestion-control sending limit?",
    "options": [
      "`LastByteSent + LastByteAcked <= cwnd + rwnd`",
      "`LastByteSent / LastByteAcked <= MSS`",
      "`LastByteSent - LastByteAcked <= max(cwnd, rwnd)`",
      "`LastByteSent - LastByteAcked <= min(cwnd, rwnd)`"
    ],
    "answer": 3,
    "explanation": "The number of unacknowledged bytes in flight (`LastByteSent - LastByteAcked`) must respect BOTH the receiver's free buffer (`rwnd`) and the network congestion window (`cwnd`), so it is bounded by `min(cwnd, rwnd)`."
  },
  {
    "id": 87,
    "section": 5,
    "topic": "Data Plane vs Control Plane",
    "question": "Compare a router's data plane and control plane in terms of function, implementation, and typical operating timescale.",
    "options": [
      "Data plane handles DNS queries; control plane handles HTTP cookies",
      "Data plane computes global routes in software (milliseconds); control plane forwards packets in hardware (nanoseconds)",
      "Data plane forwards individual packets from input to output ports in hardware (nanoseconds); control plane runs routing/management protocols in software (milliseconds)",
      "Both planes execute exclusively inside end-host web browsers"
    ],
    "answer": 2,
    "explanation": "The forwarding data plane runs per-packet lookups and switching in specialized hardware on a nanosecond timescale, whereas the routing/management control plane runs in software on a millisecond timescale to build forwarding tables."
  },
  {
    "id": 88,
    "section": 5,
    "topic": "SDN Control Plane",
    "question": "How does a logically centralized (SDN) control plane differ from the traditional per-router control plane?",
    "options": [
      "In SDN, routers have no data plane and send every data packet to the remote controller",
      "In SDN, routers cannot forward packets unless the user runs Wireshark",
      "In SDN, a distinct remote controller computes forwarding tables and installs them into local control agents (CAs) on routers, rather than every router running distributed routing algorithms independently",
      "In SDN, IP addresses are replaced by 48-bit MAC addresses across the entire Internet"
    ],
    "answer": 2,
    "explanation": "In a traditional network, each router runs its own routing algorithm instance and exchanges routing messages with peers. In SDN, a logically centralized remote controller computes and distributes flow/forwarding tables to local control agents (CAs)."
  },
  {
    "id": 89,
    "section": 5,
    "topic": "Router Switching Fabrics",
    "question": "Among the three classic router switching fabric architectures—switching via memory, via a shared bus, and via an interconnection network (crossbar)—which allows multiple packets to be switched simultaneously across non-conflicting input/output ports?",
    "options": [
      "Switching via system memory under direct CPU control",
      "Switching via a crossbar interconnection network",
      "Switching via a single shared bus",
      "None of them; all routers switch strictly one packet at a time"
    ],
    "answer": 1,
    "explanation": "Memory switching is bottlenecked by CPU/memory bus bandwidth, and a shared bus allows only one packet to cross at a time. A crossbar switch connects N inputs to N outputs via parallel paths, letting non-conflicting packets transfer simultaneously."
  },
  {
    "id": 90,
    "section": 5,
    "topic": "Router Input & Output Queueing",
    "question": "Why is buffering (queueing) needed at a router's output port even if the switching fabric is much faster than the input links?",
    "options": [
      "Because multiple packets arriving from different input ports can be switched to the same output port faster than that single outgoing link's transmission rate",
      "Because Ethernet cables cannot carry IPv4 headers without a 1-second delay",
      "Because output ports must wait for DNS resolution before sending each packet",
      "Because IPv4 requires routers to reassemble all fragments before transmitting"
    ],
    "answer": 0,
    "explanation": "When packets from several input ports are switched concurrently toward the same output port, their combined arrival rate exceeds the outgoing link's transmission rate R, requiring an output buffer (and causing drops if full)."
  },
  {
    "id": 91,
    "section": 5,
    "topic": "Generalized Forwarding",
    "question": "How does generalized ('match-plus-action') forwarding in SDN/OpenFlow extend traditional destination-based forwarding?",
    "options": [
      "It matches only on the first 8 bits of the destination IP address",
      "It restricts routers to forwarding only HTTP port 80 traffic",
      "It removes all headers from packets before switching them",
      "It can match on arbitrary combinations of Link, Network, and Transport header fields and perform actions such as forward, drop, or header rewrite"
    ],
    "answer": 3,
    "explanation": "Traditional forwarding looks up only the destination IP address to choose an output port. Generalized match-plus-action forwarding matches any set of header fields (MAC, IP, ports, protocol) and supports forwarding, dropping, or modifying fields."
  },
  {
    "id": 92,
    "section": 5,
    "topic": "Longest-Prefix Matching",
    "question": "A router uses longest-prefix matching with entries:\n- `11001000 00010111 00010*** ********` -> Interface 0\n- `11001000 00010111 00011000 ********` -> Interface 1\n- `11001000 00010111 00011*** ********` -> Interface 2\n- otherwise -> Interface 3\nTo which interface is destination `11001000 00010111 00011000 10110001` forwarded?",
    "options": [
      "Interface 1",
      "Interface 0",
      "Interface 2",
      "Interface 3"
    ],
    "answer": 0,
    "explanation": "The address matches both Interface 2 (21-bit prefix `...00011`) and Interface 1 (24-bit prefix `...00011000`). Longest-prefix matching chooses the more specific 24-bit match: Interface 1."
  },
  {
    "id": 93,
    "section": 5,
    "topic": "Binary LPM Address Counts",
    "question": "A datagram network uses 8-bit host addresses and longest-prefix matching with table:\n- `00` -> Interface 0\n- `010` -> Interface 1\n- `01` -> Interface 2\n- `101` -> Interface 1\n- `1` -> Interface 3\nHow many total 8-bit addresses are forwarded to Interface 1 and Interface 2, respectively?",
    "options": [
      "Interface 1: 64 addresses; Interface 2: 32 addresses",
      "Interface 1: 64 addresses; Interface 2: 64 addresses",
      "Interface 1: 96 addresses; Interface 2: 32 addresses",
      "Interface 1: 32 addresses; Interface 2: 64 addresses"
    ],
    "answer": 0,
    "explanation": "For 8-bit addresses: `010` has 5 host bits (`2^5 = 32`) and `101` has 5 host bits (`2^5 = 32`), giving Interface 1 `32 + 32 = 64` addresses. Prefix `01` covers 64 addresses (`010xxxxx` + `011xxxxx`), but `010xxxxx` matches the longer `010` entry first, leaving only `011xxxxx` (`2^5 = 32`) for Interface 2."
  },
  {
    "id": 94,
    "section": 5,
    "topic": "IPv4 Header Fields",
    "question": "You inspect an IPv4 ping (ICMP Echo Request) packet in Wireshark and observe `Header Length = 20 bytes` and `Total Length = 84 bytes`. What is the IPv4 payload length, and what upper-layer protocol value is indicated in the IPv4 header?",
    "options": [
      "Payload = 84 bytes; Upper-layer protocol = UDP",
      "Payload = 104 bytes; Upper-layer protocol = TCP",
      "Payload = 64 bytes; Upper-layer protocol = ICMP",
      "Payload = 44 bytes; Upper-layer protocol = ARP"
    ],
    "answer": 2,
    "explanation": "IPv4 `Total Length` includes both the IP header and its payload, so `Payload Length = Total Length - Header Length = 84 - 20 = 64 bytes`. Because `ping` sends ICMP Echo Requests inside IP datagrams, the IPv4 upper-layer Protocol field indicates ICMP."
  },
  {
    "id": 95,
    "section": 5,
    "topic": "IPv4 TTL & Version",
    "question": "What is the purpose of the Time-to-Live (TTL) field in an IPv4 header, and which IPv4 header field identifies whether a datagram is IPv4 or IPv6?",
    "options": [
      "TTL records the source port number; the Flags field distinguishes IPv4 from IPv6",
      "TTL measures seconds before DNS cache expiry; the Protocol field distinguishes IPv4 from IPv6",
      "TTL bounds remaining router hops (decremented by 1 at each router so datagrams don't loop forever); the Version field distinguishes IPv4 (4) from IPv6 (6)",
      "TTL sets the TCP retransmission timeout; the Header Length field distinguishes IPv4 from IPv6"
    ],
    "answer": 2,
    "explanation": "Each router decrements the IPv4 TTL by 1 and discards the datagram if TTL reaches 0 (preventing infinite routing loops). The 4-bit Version field at the very start of the IP header indicates IPv4 (`4`) vs IPv6 (`6`)."
  },
  {
    "id": 96,
    "section": 5,
    "topic": "IPv4 Fragmentation Math",
    "question": "A 3,600-byte IPv4 datagram (20-byte IP header + 3,580-byte payload) must traverse a link with MTU = 1,500 bytes (allowing up to 1,480 bytes of payload per fragment). What are the Total Length, Fragment Offset (in 8-byte units), and More Fragments (MF) flag of the **third and final** fragment?",
    "options": [
      "Total Length = 620 bytes, Offset = 370, MF = 0",
      "Total Length = 660 bytes, Offset = 185, MF = 0",
      "Total Length = 640 bytes, Offset = 370, MF = 0",
      "Total Length = 640 bytes, Offset = 2960, MF = 1"
    ],
    "answer": 2,
    "explanation": "Fragments 1 and 2 each carry `1,480` payload bytes (`2,960` bytes total). Fragment 3 carries the remaining `3,580 - 2,960 = 620` payload bytes plus its own 20-byte IP header -> `Total Length = 640 bytes`. Its offset in 8-byte units is `2,960 / 8 = 370`, and because it is the last fragment, `MF = 0`."
  },
  {
    "id": 97,
    "section": 5,
    "topic": "IPv4 Reassembly",
    "question": "When an IPv4 datagram is fragmented by an intermediate router along a multi-hop path, where are the fragments reassembled into the original datagram?",
    "options": [
      "Only at the final destination host",
      "At the very next router immediately downstream of the small-MTU link",
      "At the first Layer-2 Ethernet switch along the path",
      "At the sender after receiving an ICMP Fragmentation Notice"
    ],
    "answer": 0,
    "explanation": "To keep core routers fast and avoid requiring all fragments to take the same path, IPv4 reassembles fragments exclusively at the final destination end system using the 16-bit ID, Flags, and Fragment Offset fields."
  },
  {
    "id": 98,
    "section": 5,
    "topic": "Subnets Definition",
    "question": "In IPv4 networking, how do you identify the subnets in a topology diagram?",
    "options": [
      "Count every individual laptop and smartphone as its own subnet",
      "Detach every interface from its host or router; each resulting isolated island of interconnected interfaces is a subnet",
      "Count the number of DNS servers in the organization",
      "Group all devices that share the same TCP port number into one subnet"
    ],
    "answer": 1,
    "explanation": "Device interfaces sharing the same subnet prefix can physically reach each other without an intervening router. Detaching interfaces from hosts and routers leaves isolated network islands—each island (including point-to-point router-to-router links) is a subnet."
  },
  {
    "id": 99,
    "section": 5,
    "topic": "CIDR Subnet Capacity",
    "question": "How many total IPv4 addresses are contained in a `/27` CIDR block (e.g., `198.51.100.192/27`), and what is its dotted-decimal subnet mask?",
    "options": [
      "32 addresses; mask `255.255.255.224`",
      "16 addresses; mask `255.255.255.240`",
      "128 addresses; mask `255.255.255.128`",
      "64 addresses; mask `255.255.255.192`",
      "27 addresses; mask `255.255.255.227`"
    ],
    "answer": 0,
    "explanation": "A `/27` prefix leaves `32 - 27 = 5` host bits, giving `2^5 = 32` total addresses. The top 3 bits of the last octet are `11100000` = `128 + 64 + 32 = 224`, so the subnet mask is `255.255.255.224`."
  },
  {
    "id": 100,
    "section": 5,
    "topic": "VLSM Subnet Allocation",
    "question": "A router interconnects three subnets drawn from `198.51.100.0/24`: Subnet A needs at least 100 addresses, Subnet B needs at least 50 addresses, and Subnet C needs at least 20 addresses. Which non-overlapping CIDR allocation satisfies all three requirements?",
    "options": [
      "A: `198.51.100.0/25`, B: `198.51.100.128/26`, C: `198.51.100.192/27`",
      "A: `198.51.100.0/26`, B: `198.51.100.64/26`, C: `198.51.100.128/28`",
      "A: `198.51.100.0/25`, B: `198.51.100.64/26`, C: `198.51.100.192/27`",
      "A: `198.51.100.0/24`, B: `198.51.100.128/25`, C: `198.51.100.192/26`"
    ],
    "answer": 0,
    "explanation": "Subnet A needs >=100 -> `/25` gives `2^7 = 128` (`0..127`). Subnet B needs >=50 -> `/26` gives `2^6 = 64` (`128..191`). Subnet C needs >=20 -> `/27` gives `2^5 = 32` (`192..223`). All three fit cleanly inside `198.51.100.0/24` with zero overlap."
  },
  {
    "id": 101,
    "section": 5,
    "topic": "DHCP Protocol Sequence",
    "question": "What is the standard four-message sequence exchanged when a newly connected host dynamically acquires an IP address via DHCP?",
    "options": [
      "DHCP Offer -> DHCP ACK -> DHCP Discover -> DHCP Request",
      "ARP Query -> DHCP Offer -> TCP SYN -> DHCP ACK",
      "DHCP Request -> DHCP Discover -> DHCP Offer -> DHCP ACK",
      "DHCP Discover -> DHCP Offer -> DHCP Request -> DHCP ACK"
    ],
    "answer": 3,
    "explanation": "Remember DORA: (1) client broadcasts `DHCP Discover`, (2) server replies with `DHCP Offer`, (3) client broadcasts `DHCP Request` selecting an offer, and (4) server confirms the lease with `DHCP ACK`."
  },
  {
    "id": 102,
    "section": 5,
    "topic": "DHCP Details & Configuration",
    "question": "Beyond assigning the host's IP address, what essential network parameters does DHCP normally provide to a joining client?",
    "options": [
      "The subnet mask, the IP address of the first-hop (default gateway) router, and the name/IP address of the local DNS server",
      "The BGP AS-PATH table for all neighboring ISPs",
      "The client's permanent 48-bit Ethernet MAC address and TLS root certificates",
      "The MAC addresses of every web server on the Internet"
    ],
    "answer": 0,
    "explanation": "DHCP supplies plug-and-play configuration: the host's leased IP address, subnet mask, default first-hop router IP, and local DNS server IP (using UDP ports 68 on the client and 67 on the server, with `0.0.0.0` -> `255.255.255.255` during discovery)."
  },
  {
    "id": 103,
    "section": 5,
    "topic": "ICANN & Address Allocation",
    "question": "Which global organization allocates blocks of IP addresses through five Regional Internet Registries (such as ARIN and RIPE NCC) and oversees delegation of the DNS root zone?",
    "options": [
      "ICANN",
      "W3C",
      "ANSI",
      "ISO"
    ],
    "answer": 0,
    "explanation": "ICANN (Internet Corporation for Assigned Names and Numbers) allocates IP address blocks via the five RIRs (ARIN, RIPE NCC, APNIC, LACNIC, AFRINIC) and manages DNS root-zone and TLD delegation."
  },
  {
    "id": 104,
    "section": 5,
    "topic": "NAT Operation",
    "question": "A home host `10.0.0.2` (source port `4100`) sends an HTTP packet to `93.184.216.34:80` through a NAT router whose public WAN IP is `198.51.100.7`. The NAT router maps this flow to WAN port `5501`. When the web server's reply arrives at the NAT router, what destination address/port does it carry, and what does the NAT router rewrite it to?",
    "options": [
      "Arrives destined to `10.0.0.2:4100`; rewritten to `198.51.100.7:5501`",
      "Arrives destined to `198.51.100.7:5501`; NAT looks up its translation table and rewrites destination to `10.0.0.2:4100`",
      "Arrives destined to `198.51.100.7:4100`; NAT leaves the header unchanged",
      "Arrives destined to `198.51.100.7:80`; NAT broadcasts it to all `10.0.0.0/24` hosts"
    ],
    "answer": 1,
    "explanation": "Outbound, NAT replaced `(10.0.0.2, 4100)` with `(198.51.100.7, 5501)` and saved the mapping in its NAT translation table. When the server replies to `198.51.100.7:5501`, NAT looks up port `5501` and rewrites the destination back to `10.0.0.2:4100`."
  },
  {
    "id": 105,
    "section": 5,
    "topic": "NAT Motivation",
    "question": "How does Network Address Translation (NAT) help mitigate IPv4 address exhaustion in home and enterprise LANs?",
    "options": [
      "It allows all devices on a private local network to share a single public IPv4 address on the WAN side, distinguishing individual flows by translated port numbers",
      "It doubles the IPv4 address field from 32 bits to 64 bits",
      "It automatically converts all IPv4 hosts to IPv6",
      "It compresses four IPv4 addresses into a single MAC address"
    ],
    "answer": 0,
    "explanation": "With NAT, hundreds of internal devices can use private non-routable addresses (like `10.0.0.0/24`) while presenting only one public IPv4 address to the outside Internet, multiplexing flows across different WAN-side port numbers."
  },
  {
    "id": 106,
    "section": 5,
    "topic": "IPv6 Header Design",
    "question": "Which set of features was intentionally **removed** from the fixed 40-byte IPv6 base header (compared to IPv4) to accelerate router forwarding?",
    "options": [
      "Source address, destination address, and hop limit",
      "Version number and payload length",
      "Header checksum, in-network router fragmentation/reassembly fields, and variable-length base header options",
      "Next-header field and flow label"
    ],
    "answer": 2,
    "explanation": "To speed router processing, IPv6 uses a fixed 40-byte header with 128-bit addresses and omits the IP header checksum (relying on link-layer CRC and transport checksums), forbids fragmentation at routers, and moves options out of the base header."
  },
  {
    "id": 107,
    "section": 5,
    "topic": "IPv6 Fields",
    "question": "In an IPv6 header, which field serves the equivalent role of IPv4's TTL (Time-to-Live), and which field identifies the upper-layer protocol (e.g., TCP or UDP)?",
    "options": [
      "Payload Length and Version",
      "Flow Label and Priority",
      "Hop Limit and Next Header",
      "Fragment Offset and Traffic Class"
    ],
    "answer": 2,
    "explanation": "IPv6 renames TTL to `Hop Limit` (decremented at each router) and replaces IPv4's Protocol field with `Next Header` (pointing to an extension header or upper-layer transport protocol)."
  },
  {
    "id": 108,
    "section": 5,
    "topic": "TCP+IP Overhead",
    "question": "What is the minimum combined header overhead (excluding Ethernet framing and optional fields) added by standard IPv4 and TCP to an application payload?",
    "options": [
      "28 bytes (20 bytes IPv4 + 8 bytes TCP)",
      "60 bytes (40 bytes IPv4 + 20 bytes TCP)",
      "40 bytes (20 bytes IPv4 + 20 bytes TCP)",
      "16 bytes (8 bytes IPv4 + 8 bytes TCP)"
    ],
    "answer": 2,
    "explanation": "Without options, an IPv4 header is 20 bytes and a TCP header is 20 bytes, totaling 40 bytes of TCP+IP overhead per segment (compared to 28 bytes for IPv4 + 8-byte UDP)."
  },
  {
    "id": 109,
    "section": 6,
    "topic": "Link-State vs Distance-Vector",
    "question": "How does a Link-State (LS) routing algorithm differ fundamentally from a Distance-Vector (DV) routing algorithm?",
    "options": [
      "LS requires UDP port 53; DV requires TCP port 443",
      "LS is used only between ISPs (inter-AS); DV is used only within Wi-Fi access points",
      "LS nodes learn the complete network topology and all link costs via link-state broadcasts and run Dijkstra's algorithm locally; DV nodes maintain and exchange distance vectors only with direct neighbors using Bellman-Ford",
      "LS nodes exchange distance estimates only with direct neighbors; DV nodes broadcast the entire network topology to all routers"
    ],
    "answer": 2,
    "explanation": "Link-State algorithms (like OSPF) flood link states so every router has global topology knowledge and runs Dijkstra's algorithm. Distance-Vector algorithms (like RIP) are decentralized: each router only knows link costs to immediate neighbors and exchanges distance vectors with them."
  },
  {
    "id": 110,
    "section": 6,
    "topic": "Dijkstra Execution",
    "question": "Consider an undirected weighted network with nodes `{a, b, c, d, e, f}` and edges: `a-b: 4`, `a-c: 2`, `b-c: 1`, `b-d: 5`, `c-d: 8`, `c-e: 10`, `d-e: 2`, `d-f: 6`, `e-f: 3`. Running Dijkstra's algorithm from source `a`, what is the shortest-path cost from `a` to `f`, and in what order are nodes added to `N'`?",
    "options": [
      "Cost = 12; order `a, c, b, e, d, f`",
      "Cost = 14; order `a, c, b, d, f, e`",
      "Cost = 15; order `a, b, c, d, e, f`",
      "Cost = 13; order `a, c, b, d, e, f`"
    ],
    "answer": 3,
    "explanation": "Start `a(0)`. Next min is `c(2)`, which relaxes `b` from 4 to `2+1=3`! Next add `b(3)`, relaxing `d` to `3+5=8`. Add `d(8)`, relaxing `e` to `8+2=10` and `f` to `8+6=14`. Add `e(10)`, relaxing `f` from 14 to `10+3=13`. Finally add `f(13)`. Order: `a, c, b, d, e, f` with cost 13 (`a->c->b->d->e->f`)."
  },
  {
    "id": 111,
    "section": 6,
    "topic": "Dijkstra Forwarding Table",
    "question": "Using the same network from source `a` (`a-b: 4`, `a-c: 2`, `b-c: 1`, `b-d: 5`, `c-d: 8`, `c-e: 10`, `d-e: 2`, `d-f: 6`, `e-f: 3`), which outgoing link from `a` appears in `a`'s forwarding table for destinations `b` and `e`?",
    "options": [
      "Destination `b`: `(a, c)`; Destination `e`: `(a, b)`",
      "Destination `b`: `(a, c)`; Destination `e`: `(a, c)`",
      "Destination `b`: `(a, b)`; Destination `e`: `(a, b)`",
      "Destination `b`: `(a, b)`; Destination `e`: `(a, c)`"
    ],
    "answer": 1,
    "explanation": "Because `a->c->b` has cost `2 + 1 = 3` (cheaper than direct `a->b` of cost 4), the shortest path from `a` to `b` begins on link `(a, c)`. Since the shortest path to `e` is `a->c->b->d->e` (cost 10), `e` also exits via `(a, c)`."
  },
  {
    "id": 112,
    "section": 6,
    "topic": "Bellman-Ford Calculation",
    "question": "Node `x` has three direct neighbors: `u` with `c(x,u) = 3`, `v` with `c(x,v) = 5`, and `w` with `c(x,w) = 2`. Those neighbors advertise their current distances to destination `z` as `D_u(z) = 6`, `D_v(z) = 3`, and `D_w(z) = 9`. Using the Bellman-Ford equation, what is `D_x(z)` and which neighbor is the next hop?",
    "options": [
      "`D_x(z) = 5`, next hop `v`",
      "`D_x(z) = 11`, next hop `w`",
      "`D_x(z) = 8`, next hop `v`",
      "`D_x(z) = 9`, next hop `u`"
    ],
    "answer": 2,
    "explanation": "By Bellman-Ford, `D_x(z) = min{ c(x,u)+D_u(z), c(x,v)+D_v(z), c(x,w)+D_w(z) } = min{ 3+6, 5+3, 2+9 } = min{ 9, 8, 11 } = 8`, achieved through neighbor `v`."
  },
  {
    "id": 113,
    "section": 6,
    "topic": "Distance-Vector Updates",
    "question": "In the asynchronous Distance-Vector routing algorithm, when does router `x` send its updated distance vector `D_x` to its neighbors?",
    "options": [
      "Only when every router in the Internet finishes a global broadcast",
      "Whenever a local link cost changes or a received neighbor vector causes `D_x` itself to change",
      "Whenever an HTTP client opens a TCP connection",
      "Only once when the router first boots up, never again"
    ],
    "answer": 1,
    "explanation": "Each DV node recomputes `D_x(y) = min_v { c(x,v) + D_v(y) }` whenever a local link cost changes or a neighbor sends a new DV. If `D_x` changes as a result, `x` notifies its immediate neighbors."
  },
  {
    "id": 114,
    "section": 6,
    "topic": "Autonomous Systems",
    "question": "What are the two main reasons the Internet organizes routers into Autonomous Systems (ASes) with separate intra-AS and inter-AS routing?",
    "options": [
      "Eliminating IPv4 headers and replacing Ethernet switches",
      "Encryption and port translation",
      "Scalability (avoiding billions of flat destinations in every table) and administrative autonomy (letting each network choose its own internal routing protocol and policies)",
      "Guaranteeing constant bit rate for streaming video"
    ],
    "answer": 2,
    "explanation": "A flat global routing table with billions of hosts wouldn't scale, and ISPs/organizations want independent administrative control over how traffic is routed inside their own networks."
  },
  {
    "id": 115,
    "section": 6,
    "topic": "Intra-AS Protocols",
    "question": "Which pairing correctly classifies common intra-AS (interior) routing protocols?",
    "options": [
      "EIGRP and BGP are link-state; OSPF is distance-vector",
      "OSPF and IS-IS are link-state; RIP and EIGRP are distance-vector",
      "OSPF and RIP are path-vector; BGP and EIGRP are link-state",
      "RIP and OSPF are inter-AS; BGP is intra-AS"
    ],
    "answer": 1,
    "explanation": "OSPF (RFC 2328) and IS-IS are link-state intra-AS protocols. RIP (classic DV exchanging vectors every 30 s) and EIGRP are distance-vector intra-AS protocols. BGP is the inter-AS path-vector protocol."
  },
  {
    "id": 116,
    "section": 6,
    "topic": "OSPF Characteristics",
    "question": "Which statement is TRUE about OSPF (Open Shortest Path First)?",
    "options": [
      "OSPF messages are carried inside TCP segments on port 179",
      "Each OSPF router floods link-state advertisements directly over IP across its AS/area, authenticates OSPF messages, and computes routes with Dijkstra's algorithm",
      "OSPF uses hop count exclusively and cannot use bandwidth or delay as link metrics",
      "OSPF is used exclusively between competing ISPs to enforce commercial routing policies"
    ],
    "answer": 1,
    "explanation": "OSPF floods link-state advertisements directly over IP (no TCP/UDP), supports flexible link cost metrics (bandwidth, delay), authenticates messages against malicious injection, and runs Dijkstra's algorithm."
  },
  {
    "id": 117,
    "section": 6,
    "topic": "Hierarchical OSPF",
    "question": "In Hierarchical OSPF, what is the role of an Area Border Router (ABR)?",
    "options": [
      "It translates private IPv4 addresses into public IPv6 addresses",
      "It connects an AS to external peer ASes using eBGP",
      "It summarizes distances to destinations within its local area and advertises them into the OSPF backbone area",
      "It floods local link-state packets across every area in the entire AS without summarization"
    ],
    "answer": 2,
    "explanation": "Hierarchical OSPF splits a large AS into a backbone and local areas. Local routers flood LSAs only inside their own area, while Area Border Routers summarize local area reachability into the backbone (and boundary routers connect to other ASes)."
  },
  {
    "id": 118,
    "section": 6,
    "topic": "BGP Purpose & Transport",
    "question": "How is BGP (Border Gateway Protocol) classified, and over what transport mechanism do two BGP peers exchange route advertisements?",
    "options": [
      "Link-layer flooding protocol running inside Ethernet switches",
      "Path-vector inter-domain protocol exchanged over semi-permanent TCP connections",
      "Link-state protocol carried directly in IP datagrams",
      "Distance-vector intra-AS protocol broadcast over UDP"
    ],
    "answer": 1,
    "explanation": "BGP is a path-vector inter-AS routing protocol ('the glue that holds the Internet together') whose peers exchange prefix reachability and path attributes over semi-permanent TCP connections."
  },
  {
    "id": 119,
    "section": 6,
    "topic": "eBGP vs iBGP",
    "question": "What are the distinct roles of eBGP and iBGP within an Autonomous System?",
    "options": [
      "iBGP exchanges routes between different ISPs; eBGP runs Dijkstra's algorithm inside one ISP",
      "eBGP encrypts IPsec tunnels; iBGP filters incoming TCP SYN packets",
      "eBGP obtains external subnet reachability from neighboring ASes; iBGP propagates that external reachability information to all internal routers within the AS",
      "eBGP routes packets inside a LAN; iBGP assigns IP addresses via DHCP"
    ],
    "answer": 2,
    "explanation": "Gateway routers run eBGP with peers in neighboring ASes to learn external prefix reachability, and run iBGP to distribute those learned external routes to all routers inside their own AS."
  },
  {
    "id": 120,
    "section": 6,
    "topic": "BGP Path Attributes",
    "question": "In a BGP route advertisement (`prefix + attributes`), what information do the two key attributes `AS-PATH` and `NEXT-HOP` provide?",
    "options": [
      "`AS-PATH` gives the OSPF link cost in milliseconds; `NEXT-HOP` sets the IPv4 TTL value",
      "`AS-PATH` lists the IP addresses of all hosts in the destination subnet; `NEXT-HOP` gives the destination MAC address",
      "`AS-PATH` lists the sequence of ASes through which the advertisement passed; `NEXT-HOP` identifies the specific interface IP of the border router leading toward the next-hop AS",
      "`AS-PATH` stores the TCP window size; `NEXT-HOP` stores the DNS server IP"
    ],
    "answer": 2,
    "explanation": "`AS-PATH` records the chain of ASes the route traversed (used for loop detection and path-length comparison), while `NEXT-HOP` specifies the IP address of the router interface used to reach the next AS along the path."
  },
  {
    "id": 121,
    "section": 6,
    "topic": "Combining BGP & OSPF",
    "question": "An internal router `1d` in AS1 learns via iBGP that external prefix `X` is reachable via gateway router `1c`. How does `1d` determine which of its own local physical interfaces to forward packets destined for `X`?",
    "options": [
      "It consults its intra-AS routing table (computed by OSPF) to find the local outgoing interface that leads to gateway `1c`, and installs that same interface for `X`",
      "It sends a DNS query for `X` to find the physical interface number",
      "It randomly selects any connected link",
      "It broadcasts an ARP query across the Internet for prefix `X`"
    ],
    "answer": 0,
    "explanation": "Inter-AS (BGP) and intra-AS (OSPF) work together: iBGP tells `1d` that `X` exits via gateway `1c`, and OSPF tells `1d` which local link interface reaches `1c`. Thus `1d` maps `X` to that local interface in its forwarding table."
  },
  {
    "id": 122,
    "section": 6,
    "topic": "Hot Potato Routing",
    "question": "Router `2d` in AS2 learns via iBGP two routes to external prefix `X` with equal local preference and equal AS-PATH length: one via gateway `2a` (intra-AS OSPF cost = 112) and one via gateway `2c` (intra-AS OSPF cost = 263). Under hot-potato routing, which gateway does `2d` choose?",
    "options": [
      "Gateway `2a`, because hot-potato routing picks the exit gateway with the smallest intra-AS cost to get traffic out of the local AS as quickly as possible",
      "It splits every single packet in half and sends fragments to both gateways",
      "Gateway `2c`, to maximize time spent inside AS2",
      "Neither; `2d` drops packets whenever two BGP routes exist"
    ],
    "answer": 0,
    "explanation": "Hot-potato routing chooses the gateway (`NEXT-HOP`) with the lowest intra-domain (OSPF) cost—getting the packet out of the local AS as cheaply as possible without worrying about external inter-domain costs."
  },
  {
    "id": 123,
    "section": 6,
    "topic": "BGP Route Selection Order",
    "question": "When a BGP router learns multiple routes to the same destination prefix, what is the standard top-three priority order for selecting the best route?",
    "options": [
      "1. Lowest OSPF metric -> 2. Largest MTU -> 3. Shortest AS-PATH",
      "1. Highest Local Preference (policy) -> 2. Shortest AS-PATH -> 3. Closest NEXT-HOP (hot potato)",
      "1. Shortest AS-PATH -> 2. Lowest router IP -> 3. Highest Local Preference",
      "1. Closest NEXT-HOP (hot potato) -> 2. Shortest AS-PATH -> 3. Highest Local Preference"
    ],
    "answer": 1,
    "explanation": "BGP evaluates routes strictly in order: first policy via highest Local Preference, then shortest AS-PATH, then closest NEXT-HOP (hot-potato routing), followed by tie-breakers (e.g., BGP identifier)."
  },
  {
    "id": 124,
    "section": 6,
    "topic": "ICMP Basics",
    "question": "How are ICMP (Internet Control Message Protocol) messages transported across the network, and what are their two primary uses?",
    "options": [
      "Carried inside TLS records; used for X.509 certificate verification",
      "Carried inside TCP segments; used for web caching and email delivery",
      "Carried directly inside IP datagrams; used for network-level error reporting (e.g., unreachable host/port, TTL expired) and echo request/reply diagnostics (`ping`)",
      "Carried directly inside Ethernet frames with no IP header; used for MAC address resolution"
    ],
    "answer": 2,
    "explanation": "ICMP sits logically at the network layer just above IP: ICMP messages are encapsulated directly in IP datagrams and report errors (unreachable destination, TTL expired) as well as handling `ping` echo requests (Type 8, Code 0) and replies (Type 0, Code 0)."
  },
  {
    "id": 125,
    "section": 6,
    "topic": "Traceroute & ICMP",
    "question": "How does `traceroute` discover each intermediate router along a path and know when to stop probing?",
    "options": [
      "It queries the root DNS server for the IP address of each intermediate router",
      "It sends ARP broadcasts with increasing MAC addresses until the destination replies",
      "It opens a BGP session with every router on the Internet and downloads their routing tables",
      "It sends probes with incrementing TTL = 1, 2, 3, ...; each router whose TTL hits 0 returns ICMP Type 11 Code 0 (TTL Expired), and the destination host returns ICMP Type 3 Code 3 (Port Unreachable) or Echo Reply to stop"
    ],
    "answer": 3,
    "explanation": "Traceroute sends sets of 3 probes with TTL = 1, 2, 3, .... The nth router decrements TTL to 0, drops the probe, and sends back ICMP `Type 11, Code 0` (TTL Expired). When probes reach the destination host (often targeting an unused UDP port), the host replies with ICMP `Type 3, Code 3` (Destination Port Unreachable), signaling traceroute to stop."
  },
  {
    "id": 126,
    "section": 6,
    "topic": "ICMP Error Payload",
    "question": "In addition to the Type and Code fields, what diagnostic snippet does an ICMP error message include so the original sender can identify which flow triggered the error?",
    "options": [
      "The complete HTML body of the webpage being requested",
      "The full BGP forwarding table of the router that generated the error",
      "The Ethernet preamble and CRC of the incoming frame",
      "The IP header plus the first 8 bytes of the IP datagram payload that caused the error"
    ],
    "answer": 3,
    "explanation": "ICMP error messages carry the Type, Code, and the original IP header plus the first 8 bytes of the offending datagram's payload (which contains the TCP/UDP source and destination ports), enabling the sender to match the error to the right socket/process."
  },
  {
    "id": 127,
    "section": 7,
    "topic": "Link Layer Implementation",
    "question": "Where is the Link layer primarily implemented in a host computer?",
    "options": [
      "Inside the network adapter / Network Interface Card (NIC) or chipset, combining hardware, firmware, and driver software",
      "Exclusively inside core ISP BGP routers",
      "Exclusively inside user-space Python application libraries",
      "Inside the browser's cookie storage engine"
    ],
    "answer": 0,
    "explanation": "The link and physical layers are implemented on each node's network adapter (NIC or integrated chipset), using a hardware controller for framing, CRC, and medium access plus software drivers interfacing with the host CPU/memory."
  },
  {
    "id": 128,
    "section": 7,
    "topic": "Multiple Access Taxonomy",
    "question": "Which pairing correctly matches the three major categories of Multiple Access (MAC) protocols to their mechanisms?",
    "options": [
      "Channel partitioning: TDMA/FDMA/CDMA; Random access: transmit immediately and back off randomly on collision; Taking turns: polling or token passing",
      "Channel partitioning: OSPF; Random access: BGP; Taking turns: TCP slow start",
      "Channel partitioning: CSMA/CA; Random access: FDMA; Taking turns: ARP broadcast",
      "Channel partitioning: Ethernet switching; Random access: DHCP; Taking turns: DNS recursion"
    ],
    "answer": 0,
    "explanation": "MAC protocols fall into three families: channel partitioning (exclusive time slots in TDMA, frequency bands in FDMA, or orthogonal codes in CDMA), random access (transmit directly, retry after random delay on collision), and taking turns (polling/token passing)."
  },
  {
    "id": 129,
    "section": 7,
    "topic": "TDMA & FDMA Drawback",
    "question": "In a 6-station LAN using TDMA or FDMA, only stations 1, 3, and 4 currently have frames to send while stations 2, 5, and 6 are idle. What happens to the channel slots or frequency bands assigned to stations 2, 5, and 6?",
    "options": [
      "They are automatically reassigned in real time to station 1 with zero overhead",
      "They trigger Ethernet collisions across all six stations",
      "They cause the switch to flood every frame out all ports",
      "They remain idle and unused, limiting each active node to its fixed fraction of channel capacity"
    ],
    "answer": 3,
    "explanation": "In fixed channel partitioning (TDMA time slots or FDMA frequency bands), each station owns an exclusive slice; if a station has nothing to send, its allocated slot or frequency band goes unused."
  },
  {
    "id": 130,
    "section": 7,
    "topic": "MAC vs IP Addresses",
    "question": "Why is a 48-bit MAC address considered 'flat and portable' (like a Social Security Number), whereas a 32-bit IP address is 'hierarchical and non-portable' (like a postal address)?",
    "options": [
      "A MAC address is used for routing across the global Internet, whereas an IP address works only inside one Ethernet cable",
      "A MAC address is 32 bits long and assigned by ICANN, whereas an IP address is 48 bits long and assigned by IEEE",
      "A MAC address is reassigned every time a laptop runs DHCP, whereas an IP address is burned into the NIC at the factory",
      "A MAC address is permanently tied to a network adapter and stays unchanged when moved to another LAN, whereas an IP address depends on the subnet to which the device is currently attached"
    ],
    "answer": 3,
    "explanation": "IEEE-allocated 48-bit MAC addresses (e.g., `1A-2F-BB-76-09-AD`) travel with the NIC wherever it connects (flat/portable). IP addresses encode subnet hierarchy so routers can aggregate prefixes, meaning a host's IP changes when it moves to a different IP subnet."
  },
  {
    "id": 131,
    "section": 7,
    "topic": "ARP Operation",
    "question": "Host A wants to send an IP datagram to Host B on the same LAN, knows B's IP address, but does not have B's MAC address in its ARP table. How does ARP resolve this?",
    "options": [
      "A broadcasts an ARP query frame to destination MAC `FF-FF-FF-FF-FF-FF` containing B's IP; B replies with a unicast ARP response containing B's MAC address, which A caches with a TTL",
      "A sends a TCP SYN directly to B's IP address without a Layer-2 frame header",
      "A queries the root DNS server for B's MAC address",
      "A asks its ISP's BGP router to look up B's MAC address"
    ],
    "answer": 0,
    "explanation": "ARP resolves an IP address to a MAC address within the same LAN by broadcasting an ARP query (`FF-FF-FF-FF-FF-FF`). Only the target node B replies (unicast) with its MAC address, and A stores `<IP, MAC, TTL>` (typically ~20 min) in its ARP table."
  },
  {
    "id": 132,
    "section": 7,
    "topic": "Cross-LAN IP & MAC Addressing",
    "question": "Host A (`IP: 10.1.1.10`, `MAC: AA-AA`) sends an IP datagram to Host B (`IP: 10.2.2.20`, `MAC: BB-BB`) on a different subnet via Router R (LAN-A interface `MAC: R1-11`, LAN-B interface `MAC: R2-22`). What are the IP and MAC headers on the frame traveling from **A to R**, and then from **R to B**?",
    "options": [
      "A->R: `IP 10.1.1.10->10.2.2.20`, `MAC AA-AA->BB-BB`; R->B: `IP 10.1.1.10->10.2.2.20`, `MAC AA-AA->BB-BB`",
      "A->R: `IP 10.1.1.10->10.2.2.20`, `MAC R1-11->AA-AA`; R->B: `IP 10.2.2.20->10.1.1.10`, `MAC BB-BB->R2-22`",
      "A->R: `IP 10.1.1.10->R`, `MAC AA-AA->BB-BB`; R->B: `IP R->10.2.2.20`, `MAC R1-11->BB-BB`",
      "A->R: `IP 10.1.1.10->10.2.2.20`, `MAC AA-AA->R1-11`; R->B: `IP 10.1.1.10->10.2.2.20`, `MAC R2-22->BB-BB`"
    ],
    "answer": 3,
    "explanation": "End-to-end IP addresses (`src=A, dst=B`) stay unchanged across routers (absent NAT), whereas link-layer MAC addresses are rewritten at every hop: first `AA-AA -> R1-11` on LAN A, then `R2-22 -> BB-BB` on LAN B."
  },
  {
    "id": 133,
    "section": 7,
    "topic": "Ethernet Topologies",
    "question": "Why have modern switched star-topology Ethernet LANs replaced legacy shared coaxial bus Ethernet?",
    "options": [
      "In a switched Ethernet LAN, each host has a dedicated link to the switch so non-overlapping transmissions occur simultaneously with no collisions, whereas bus Ethernet put all nodes in a single collision domain",
      "Bus Ethernet required every host to run BGP",
      "Bus Ethernet could not carry IPv4 datagrams",
      "Switched Ethernet eliminates MAC addresses and CRC checks"
    ],
    "answer": 0,
    "explanation": "On a shared coax bus, all nodes share one collision domain. With a central Layer-2 switch, every spoke is a separate collision-free point-to-point Ethernet link allowing simultaneous transmissions (e.g., A->A' and B->B' concurrently)."
  },
  {
    "id": 134,
    "section": 7,
    "topic": "Ethernet Frame Fields",
    "question": "In an Ethernet frame, what are the roles of the 8-byte Preamble, the Type field, and the CRC field?",
    "options": [
      "Preamble encrypts the payload; Type specifies TCP port; CRC stores the router's TTL",
      "Preamble synchronizes sender/receiver clocks (`10101010` x7 + `10101011`); Type identifies the higher-layer protocol (e.g., IP) for demultiplexing; CRC detects bit errors so corrupted frames are dropped",
      "Preamble holds the destination MAC; Type holds the source MAC; CRC triggers an automatic Ethernet ACK",
      "Preamble indicates frame length in seconds; Type sets Wi-Fi channel; CRC replaces IPv4 checksums"
    ],
    "answer": 1,
    "explanation": "Ethernet's 8-byte preamble wakes and synchronizes receiver clocks, the 2-byte Type field demultiplexes the payload up to the right network-layer protocol (usually IPv4/IPv6 or ARP), and the 4-byte CRC lets the receiving NIC detect and discard corrupted frames."
  },
  {
    "id": 135,
    "section": 7,
    "topic": "Ethernet Service Model",
    "question": "How does standard Ethernet handle connection setup and error recovery when a receiving NIC detects a CRC error in an incoming frame?",
    "options": [
      "Ethernet is connection-oriented and sends a NACK frame requesting link-layer retransmission",
      "Ethernet is connectionless and unreliable: the receiving NIC simply drops the corrupted frame without sending ACKs or NACKs, leaving recovery to upper layers like TCP",
      "Ethernet automatically repairs up to 64 bit flips using RSA",
      "Ethernet asks the switch to pause all ports for 10 seconds"
    ],
    "answer": 1,
    "explanation": "Ethernet provides connectionless (no NIC handshake) and unreliable delivery (no link-layer ACKs/NACKs). Frames failing CRC or addressed to another non-broadcast MAC are simply discarded; reliable apps rely on TCP above."
  },
  {
    "id": 136,
    "section": 7,
    "topic": "Switch Self-Learning",
    "question": "Why are Ethernet switches described as 'transparent, plug-and-play, and self-learning'?",
    "options": [
      "Switches broadcast OSPF link-state advertisements to learn IP subnets",
      "Switches require every host to send a DHCP Discover message to register its MAC address",
      "Hosts are unaware of the switch, administrators do not need to configure forwarding entries manually, and the switch automatically populates its switch table `(MAC, interface, TTL)` by observing the **source** MAC address of arriving frames",
      "Switches learn host locations by inspecting the **destination** MAC address of arriving frames"
    ],
    "answer": 2,
    "explanation": "When a frame arrives on interface `i`, the switch records `(source MAC, i, TTL)` in its switch table automatically—requiring zero admin setup and remaining invisible (transparent) to hosts."
  },
  {
    "id": 137,
    "section": 7,
    "topic": "Switch Filtering & Forwarding",
    "question": "A Layer-2 Ethernet switch with an empty switch table receives a frame on Port 1 from `Source = Host A` addressed to `Dest = Host B`. What two actions does the switch perform?",
    "options": [
      "Sends an ARP query to learn Host B's port before forwarding",
      "Records `(Host B, Port 1)` and drops the frame",
      "Records `(Host A, Port 1)` in its switch table and floods the frame out all ports **except** Port 1",
      "Floods the frame out all ports including Port 1 without updating its table"
    ],
    "answer": 2,
    "explanation": "First, the switch learns `(Host A, Port 1)` from the source MAC. Next, because `Host B` is not yet in the switch table, the switch floods the frame out every interface except the arriving interface (Port 1). If `Host B` later replies on Port 4, the switch learns `(Host B, Port 4)` and forwards directly to Port 1."
  },
  {
    "id": 138,
    "section": 7,
    "topic": "Switch Filtering Same-Port Rule",
    "question": "A switch receives a frame on Port 2 from Host X destined for Host Y. Upon checking its switch table, it finds an existing entry mapping Host Y to **Port 2** as well. What does the switch do?",
    "options": [
      "Drops (filters) the frame, because the destination is already reachable on the same incoming segment",
      "Rewrites the destination MAC to broadcast `FF-FF-FF-FF-FF-FF`",
      "Floods the frame out all other ports",
      "Forwards the frame back out Port 2"
    ],
    "answer": 0,
    "explanation": "If the switch table shows the destination MAC resides on the exact same interface from which the frame arrived (e.g., via a shared hub/segment attached to Port 2), the switch filters (drops) the frame to avoid unnecessary forwarding."
  },
  {
    "id": 139,
    "section": 7,
    "topic": "Switch Simultaneous Transfers",
    "question": "On a 6-port Ethernet switch connecting hosts A (port 1), B (port 2), C (port 3), A' (port 4), B' (port 5), and C' (port 6), which pair of transmissions can proceed simultaneously without contention at the outgoing link?",
    "options": [
      "A -> A' and B -> B'",
      "B -> A' and C -> A'",
      "A -> C' and B -> C'",
      "A -> A' and C -> A'"
    ],
    "answer": 0,
    "explanation": "Non-overlapping paths (`A -> A'` using ports 1 & 4, and `B -> B'` using ports 2 & 5) run simultaneously with zero collision. Two senders targeting the same destination port (`A -> A'` and `C -> A'`) contend for outgoing port 4 and must be buffered/serialized."
  },
  {
    "id": 140,
    "section": 7,
    "topic": "Switches vs Routers",
    "question": "Which comparison accurately contrasts Layer-2 switches and Layer-3 routers?",
    "options": [
      "Switches are never store-and-forward; routers never buffer packets",
      "Switches examine IP headers and compute tables via OSPF/BGP; routers examine MAC headers and learn via flooding",
      "Switches isolate IP subnets with NAT; routers create a single flat broadcast domain",
      "Both are store-and-forward devices, but switches operate at Layer 2 using MAC addresses and self-learning tables, whereas routers operate at Layer 3 using IP addresses and routing algorithms"
    ],
    "answer": 3,
    "explanation": "Both switches and routers store-and-forward packets using forwarding tables. Switches operate at Layer 2 on MAC headers via self-learning/flooding; routers operate at Layer 3 on IP headers using routing protocols."
  },
  {
    "id": 141,
    "section": 7,
    "topic": "Day in the Life of a Web Request",
    "question": "A freshly booted laptop plugs into a campus Ethernet switch and the user opens `http://www.example.com` for the first time (all caches empty). What is the correct chronological order of protocols executed to retrieve the webpage?",
    "options": [
      "ARP -> TCP 3-way handshake -> DHCP -> DNS -> HTTP GET/Response",
      "DNS -> DHCP -> ARP -> HTTP -> TCP",
      "HTTP GET -> DNS -> DHCP -> ARP -> TCP 3-way handshake",
      "DHCP -> ARP (for first-hop router) -> DNS -> TCP 3-way handshake -> HTTP GET/Response"
    ],
    "answer": 3,
    "explanation": "First, DHCP obtains the laptop's IP, default gateway IP, and local DNS IP. Second, ARP resolves the first-hop router's MAC so the laptop can send frames off-subnet. Third, DNS resolves `www.example.com` to its IP. Fourth, TCP runs the 3-way handshake with the web server. Fifth, HTTP GET/Response transfers the page."
  },
  {
    "id": 142,
    "section": 7,
    "topic": "Encapsulation in DHCP & DNS",
    "question": "During the initial 'Day in the Life' startup when a laptop sends a DHCP Discover message over Ethernet, how is that message encapsulated from innermost to outermost layer?",
    "options": [
      "DHCP -> TCP -> IP -> Ethernet",
      "DHCP -> UDP -> IP -> Ethernet (broadcast destination MAC `FF-FF-FF-FF-FF-FF`)",
      "DHCP -> ICMP -> IP -> Ethernet",
      "DHCP -> ARP -> Ethernet"
    ],
    "answer": 1,
    "explanation": "DHCP runs over UDP (client port 68 -> server port 67), encapsulated inside an IP datagram (`0.0.0.0 -> 255.255.255.255`), encapsulated inside a broadcast Ethernet frame (`FF-FF-FF-FF-FF-FF`) so it reaches the LAN's DHCP server."
  },
  {
    "id": 143,
    "section": 8,
    "topic": "Wireless Network Elements",
    "question": "How does infrastructure mode differ from ad hoc mode in wireless networks?",
    "options": [
      "Infrastructure mode cannot support mobile laptops; ad hoc mode supports only stationary desktops",
      "Infrastructure mode connects wireless hosts to a wired network through a base station (AP/cell tower) and supports handoff; ad hoc mode has no base stations so nodes communicate and route directly among themselves",
      "Ad hoc mode uses Ethernet cables between wireless hosts",
      "Ad hoc mode requires a cellular eNode-B; infrastructure mode forbids wired connections"
    ],
    "answer": 1,
    "explanation": "In infrastructure mode, base stations (802.11 APs or cellular towers) relay packets between wireless hosts and the wired network, with handoff as hosts move. In ad hoc mode, there are no base stations—nodes self-organize and communicate within direct radio range."
  },
  {
    "id": 144,
    "section": 8,
    "topic": "Wireless Link Impairments",
    "question": "Which three physical phenomena make wireless links significantly more challenging than wired links?",
    "options": [
      "TCP slow start, BGP policy conflicts, and DNS TTL expiry",
      "Fiber chromatic dispersion, twisted-pair crosstalk, and coaxial termination loss",
      "ARP table overflow, NAT port exhaustion, and IPv4 fragmentation",
      "Path loss (signal attenuation), interference from other RF sources in shared bands, and multipath propagation (reflections arriving at slightly different times)"
    ],
    "answer": 3,
    "explanation": "Wireless radio links suffer from signal attenuation (path loss through matter/distance), interference from other transmitters sharing bands like 2.4 GHz, and multipath propagation where reflected copies of a signal arrive out of phase at the receiver."
  },
  {
    "id": 145,
    "section": 8,
    "topic": "SNR, BER & Rate Adaptation",
    "question": "As a Wi-Fi laptop walks farther away from its Access Point, its Signal-to-Noise Ratio (SNR) drops and its Bit Error Rate (BER) rises. How does 802.11 dynamic rate adaptation respond?",
    "options": [
      "It steps down to a lower-rate, more noise-tolerant physical modulation (e.g., QAM256 -> QAM16 -> BPSK) to bring the BER back below acceptable limits",
      "It switches from 802.11 to wired Ethernet automatically",
      "It switches to a higher-order modulation (e.g., QAM256) to send bits faster before losing contact",
      "It disables CRC checking so corrupted frames are accepted"
    ],
    "answer": 0,
    "explanation": "Higher-rate modulations (like QAM256) require a high SNR to keep BER low. When mobility lowers SNR and pushes BER too high, rate adaptation shifts to a lower transmission rate modulation (such as QAM16 or BPSK) that maintains a low BER at lower SNR."
  },
  {
    "id": 146,
    "section": 8,
    "topic": "Hidden Terminal Problem",
    "question": "In a wireless network where nodes A and B can hear each other, and nodes B and C can hear each other, what causes the Hidden Terminal Problem?",
    "options": [
      "Nodes A and C share the same 48-bit MAC address",
      "Nodes A and C cannot hear each other (due to distance/obstruction/fading), so both sense an idle medium and transmit simultaneously to B, causing a collision at B",
      "Node B turns off its radio while forwarding packets",
      "Node A uses IPv6 while Node C uses IPv4"
    ],
    "answer": 1,
    "explanation": "Because radio signals attenuate over distance or obstacles, A and C are hidden from each other. Neither detects the other's ongoing transmission, so both can transmit to B at once and collide at B's receiver."
  },
  {
    "id": 147,
    "section": 8,
    "topic": "CDMA Encoding & Decoding",
    "question": "Two CDMA senders transmit simultaneously using orthogonal 4-chip codes `c1 = (1, 1, 1, 1)` and `c2 = (1, -1, 1, -1)`. Sender 1 transmits data bit `d1 = -1` and Sender 2 transmits `d2 = +1`. What is the summed channel signal `z`, and what does Receiver 1 compute via `(z · c1) / 4`?",
    "options": [
      "`z = (0, 2, 0, 2)`; decoded `d1 = +1`",
      "`z = (2, 0, 2, 0)`; decoded `d1 = +1`",
      "`z = (-2, 0, -2, 0)`; decoded `d1 = -1`",
      "`z = (0, -2, 0, -2)`; decoded `d1 = -1`"
    ],
    "answer": 3,
    "explanation": "Sender 1 encodes `d1 * c1 = (-1, -1, -1, -1)`. Sender 2 encodes `d2 * c2 = (1, -1, 1, -1)`. Channel sum `z = (-1+1, -1-1, -1+1, -1-1) = (0, -2, 0, -2)`. Receiver 1 computes `(0*1 + (-2)*1 + 0*1 + (-2)*1) / 4 = -4 / 4 = -1`, cleanly recovering `d1` despite Sender 2's simultaneous transmission."
  },
  {
    "id": 148,
    "section": 8,
    "topic": "802.11 Scanning & Association",
    "question": "How does **passive scanning** differ from **active scanning** when an 802.11 Wi-Fi host searches for an Access Point to associate with?",
    "options": [
      "In passive scanning, the host listens across channels for periodic beacon frames broadcast by APs; in active scanning, the host broadcasts Probe Request frames and waits for Probe Responses from nearby APs",
      "Passive scanning uses Bluetooth; active scanning uses 4G LTE",
      "Passive scanning skips DHCP; active scanning skips association",
      "Passive scanning broadcasts Probe Requests; active scanning waits silently for beacons"
    ],
    "answer": 0,
    "explanation": "In passive scanning, a wireless host listens for AP beacon frames (carrying SSID and AP MAC) before sending an Association Request. In active scanning, the host proactively broadcasts Probe Request frames, collects Probe Responses, and then associates with the chosen AP."
  },
  {
    "id": 149,
    "section": 8,
    "topic": "Why 802.11 Uses CSMA/CA",
    "question": "Why does IEEE 802.11 Wi-Fi use CSMA/CA (Collision Avoidance) rather than wired Ethernet's CSMA/CD (Collision Detection)?",
    "options": [
      "CSMA/CD only works at speeds below 1 Mbps",
      "A wireless NIC's own strong outgoing signal overwhelms weak incoming signals at its antenna, and hidden terminals/fading make reliably detecting collisions at the sender impractical",
      "Wi-Fi frames do not have source or destination MAC addresses",
      "Wi-Fi channels never experience collisions"
    ],
    "answer": 1,
    "explanation": "On wireless channels, transmitted power is orders of magnitude stronger than received power (preventing simultaneous transmit-and-listen collision detection), and hidden terminals mean collisions occur at the receiver rather than the sender. Thus 802.11 focuses on avoiding collisions (CSMA/CA) and confirming receipt with link-layer ACKs."
  },
  {
    "id": 150,
    "section": 8,
    "topic": "802.11 Frame Addresses",
    "question": "An 802.11 Wi-Fi frame header contains up to four MAC address fields, whereas Ethernet has only two. In infrastructure mode, when a wireless host H1 sends a frame via AP to first-hop router R1, what is the role of **Address 3**?",
    "options": [
      "It stores the host's 64-bit cellular IMSI",
      "It carries the MAC address of the router interface (R1) so the AP can translate the 802.11 frame into a standard 802.3 Ethernet frame addressed to R1 (while Address 1 = AP MAC and Address 2 = H1 MAC)",
      "It is used exclusively in ad hoc mode and always blank when talking to an AP",
      "It carries the IP address of the local DNS server"
    ],
    "answer": 1,
    "explanation": "In 802.11 infrastructure mode, Address 1 is the immediate wireless receiver (AP), Address 2 is the wireless transmitter (H1), and Address 3 holds the router's MAC (R1) so the AP (a Layer-2 bridge) knows the Ethernet destination MAC to put on the wired 802.3 frame. Address 4 is used only in ad hoc/WDS mode."
  },
  {
    "id": 151,
    "section": 8,
    "topic": "802.11 Intra-Subnet Mobility",
    "question": "A wireless host H1 moves from BSS 1 (AP 1) to BSS 2 (AP 2), where both APs connect to the same Ethernet switch within the **same IP subnet**. How does the switch learn to forward future frames for H1 through AP 2?",
    "options": [
      "The switch permanently drops all traffic to H1 until manually rebooted",
      "H1 must obtain a brand-new IP address from a different subnet",
      "Through standard Ethernet switch self-learning: as soon as H1 transmits a frame via AP 2, the switch updates its table to map H1's MAC address to AP 2's port",
      "BGP floods a new `/32` route for H1 across the global Internet"
    ],
    "answer": 2,
    "explanation": "Because both APs belong to the same IP subnet, H1 keeps its IP address. Once H1 associates with AP 2 and sends a frame, the self-learning Ethernet switch sees H1's source MAC arriving on AP 2's interface and updates its switch table."
  },
  {
    "id": 152,
    "section": 8,
    "topic": "802.11 Power Management & Bluetooth",
    "question": "How does 802.11 power management save battery on mobile devices, and how does Bluetooth coordinate channel access in a short-range Personal Area Network (<10 m)?",
    "options": [
      "802.11 nodes turn off their MAC address; Bluetooth uses wired Ethernet switches",
      "802.11 nodes notify the AP they will sleep until the next beacon frame (so the AP buffers frames); Bluetooth uses an ad hoc master/client polling scheme in the 2.4 GHz band",
      "802.11 nodes sleep permanently until DHCP expires; Bluetooth uses BGP",
      "802.11 nodes disable encryption to save power; Bluetooth uses cellular eNode-B base stations"
    ],
    "answer": 1,
    "explanation": "In 802.11 power management, a station tells the AP it is going to sleep until the next beacon frame, letting it power down its radio while the AP holds frames. Bluetooth is a <10 m ad hoc PAN (2.4–2.5 GHz) where a master controller polls active client devices (with inactive ones parked)."
  },
  {
    "id": 153,
    "section": 8,
    "topic": "4G LTE Architecture",
    "question": "In the 4G LTE Enhanced Packet Core (EPC), which component handles **control-plane** authentication, mobility tracking, handover coordination, and tunnel setup, and which database stores subscriber home-network identity/service profiles?",
    "options": [
      "S-GW (control plane) and P-GW (subscriber database)",
      "NAT router for control plane and ARP table for subscriber profiles",
      "MME (Mobility Management Entity) for control-plane management and HSS (Home Subscriber Service) for home subscriber profiles",
      "eNode-B for subscriber database and DNS for tunnel setup"
    ],
    "answer": 2,
    "explanation": "In 4G LTE, the MME manages the control plane (authenticating the UE with the HSS, tracking/paging, handover, and configuring data-plane tunnels), while the HSS stores subscriber identity (IMSI) and service data in the home network."
  },
  {
    "id": 154,
    "section": 8,
    "topic": "4G LTE Data Plane & Gateways",
    "question": "What are the roles of the Serving Gateway (S-GW) and Packet Data Network Gateway (P-GW) in 4G LTE?",
    "options": [
      "They lie on the data plane carrying user IP packets via GTP-U/UDP tunnels between the eNode-B and the Internet, with the P-GW acting as the cellular network's Internet gateway router (and providing NAT)",
      "They run exclusively inside the smartphone's operating system",
      "They transmit 802.11 Wi-Fi beacon frames inside homes",
      "They replace SIM cards by storing 48-bit Ethernet MAC addresses"
    ],
    "answer": 0,
    "explanation": "S-GW and P-GW form the LTE data plane. User datagrams are encapsulated in GTP-U inside UDP tunnels from the eNode-B -> S-GW -> P-GW, and the P-GW serves as the gateway router connecting the cellular core to the external Internet (including NAT)."
  },
  {
    "id": 155,
    "section": 8,
    "topic": "LTE Tunneling (GTP-U)",
    "question": "Why does 4G LTE extensively encapsulate mobile datagrams in GTP-U (GPRS Tunneling Protocol) over UDP tunnels between the base station, S-GW, and P-GW?",
    "options": [
      "To simplify mobility: when a mobile moves to a new base station, only the tunnel endpoint IP at the S-GW needs to change while the mobile's ongoing IP flows remain uninterrupted",
      "To prevent the mobile device from connecting to HTTPS websites",
      "Because cellular base stations cannot forward IP packets without TCP",
      "To convert IPv6 packets into SMTP emails"
    ],
    "answer": 0,
    "explanation": "Tunneling decouples the mobile's permanent/session IP from its physical point of attachment: during handover, the MME simply tells the S-GW to update the tunnel endpoint to the new target base station."
  },
  {
    "id": 156,
    "section": 8,
    "topic": "Why Router-Based Mobility Fails",
    "question": "Why doesn't the Internet handle global user mobility simply by having routers advertise every visiting mobile device's individual permanent IP address in normal BGP/OSPF routing tables?",
    "options": [
      "Routers cannot inspect IP addresses of mobile smartphones",
      "Wireless links cannot carry IP datagrams",
      "It does not scale to billions of mobile devices constantly moving—routing tables and route update traffic would explode worldwide",
      "Longest-prefix matching cannot match a `/32` host IP address"
    ],
    "answer": 2,
    "explanation": "While longest-prefix matching could technically route individual `/32` mobile addresses, advertising and updating routes for billions of moving devices globally is completely unscalable—so mobility is handled at the network edge via home/visited networks."
  },
  {
    "id": 157,
    "section": 8,
    "topic": "Indirect vs Direct Mobile Routing",
    "question": "Compare **indirect routing** and **direct routing** for reaching a roaming mobile node in a visited network.",
    "options": [
      "Indirect routing sends correspondent traffic through the home network first (transparent to the correspondent, preserves TCP connections, but suffers from triangle routing); direct routing lets the correspondent query the home network and send directly to the visited network (avoids triangle routing, but is non-transparent and more complex when the mobile moves again)",
      "Indirect routing avoids triangle routing; direct routing always routes packets through the home gateway",
      "Indirect routing breaks TCP connections on every move; direct routing requires zero changes at the correspondent",
      "Both approaches require the mobile device to power down while moving"
    ],
    "answer": 0,
    "explanation": "In indirect routing, the correspondent always sends to the mobile's permanent home address and the home gateway tunnels packets to the visited network—keeping mobility transparent to the correspondent at the cost of triangle routing. Direct routing avoids triangle routing by exposing the visited care-of-address to the correspondent, sacrificing transparency."
  },
  {
    "id": 158,
    "section": 8,
    "topic": "4G Handover Sequence",
    "question": "During an intra-network 4G LTE handover from a source base station (BS) to a target BS, what happens after the target BS pre-allocates radio slots and the mobile switches to the target BS?",
    "options": [
      "The mobile broadcasts an ARP request to all cell towers worldwide",
      "The mobile must disconnect from the Internet and re-insert its SIM card",
      "The correspondent directly reconfigures the source BS's radio channels",
      "The target BS informs the MME that it is now serving the mobile, the MME instructs the S-GW to switch the data-plane tunnel endpoint to the target BS, and the source BS releases its resources"
    ],
    "answer": 3,
    "explanation": "During handover: source BS requests target BS -> target BS allocates radio slots & ACKs -> source BS tells mobile to switch and briefly forwards in-flight packets to target BS -> target BS notifies MME -> MME switches S-GW's tunnel endpoint to target BS -> source BS releases resources."
  },
  {
    "id": 159,
    "section": 8,
    "topic": "Mobile IP Architecture",
    "question": "In Mobile IP (RFC 5944), what is a 'care-of-address' (COA)?",
    "options": [
      "A temporary IP address acquired by a mobile node in a visited (foreign) network and registered with its home network so packets can be tunneled to it",
      "A special broadcast address used only for DHCP Discover",
      "The permanent MAC address assigned to a smartphone by its manufacturer",
      "The IP address of the nearest DNS root server"
    ],
    "answer": 0,
    "explanation": "In Mobile IP, a mobile retains its permanent home IP address while obtaining a temporary care-of-address in the visited network and registering that COA with its home agent."
  },
  {
    "id": 160,
    "section": 8,
    "topic": "Wireless Impact on TCP",
    "question": "Why can standard TCP suffer unnecessary throughput degradation when running over wireless and mobile links?",
    "options": [
      "Wireless links disable TCP port numbers",
      "TCP interprets packet losses caused by wireless bit errors or handover delays as network congestion and unnecessarily cuts its congestion window (`cwnd`)",
      "TCP automatically switches to UDP whenever SNR drops",
      "TCP cannot be encapsulated inside 802.11 or LTE frames"
    ],
    "answer": 1,
    "explanation": "Logically TCP runs unchanged over wireless links, but performance suffers because classic TCP assumes packet loss implies router congestion—so bit-error drops or brief handover losses cause TCP to shrink `cwnd` unnecessarily."
  },
  {
    "id": 161,
    "section": 9,
    "topic": "Security Properties",
    "question": "Which pairing accurately defines the four core properties of network security?",
    "options": [
      "Confidentiality: MAC filtering; Authentication: ARP caching; Integrity: TTL decrementing; Availability: routing loops",
      "Confidentiality: only sender and intended receiver understand contents; Authentication: confirming identities; Integrity: detecting unauthorized message alteration; Availability: services remain accessible to legitimate users",
      "Confidentiality: blocking DoS attacks; Authentication: encrypting bulk files; Integrity: compressing packets; Availability: hiding IP addresses",
      "Confidentiality: checksum verification; Authentication: DNS resolution; Integrity: NAT translation; Availability: TCP flow control"
    ],
    "answer": 1,
    "explanation": "The four foundational security goals are Confidentiality (encryption keeps data secret), Authentication (verifying who you are talking to), Message Integrity (detecting tampering), and Service Availability (ensuring legitimate access isn't denied)."
  },
  {
    "id": 162,
    "section": 9,
    "topic": "One-Way Hash Functions",
    "question": "What are the two defining security properties of a cryptographic one-way hash function `H`?",
    "options": [
      "Fixed 32-bit output and reliance on a shared symmetric secret key",
      "Reversible decryption with a public key, and output longer than the input",
      "Random output for the same input each time, and ability to encrypt arbitrary files",
      "One-way (given `h = H(m)`, infeasible to find `m`) and collision resistance (infeasible to find two distinct inputs `m1 != m2` with `H(m1) = H(m2)`)"
    ],
    "answer": 3,
    "explanation": "Cryptographic hash functions map arbitrary-length inputs to fixed-length digests and must be one-way (preimage resistant) and collision resistant—making them vital for password storage, integrity checks, digital signatures, and blockchains."
  },
  {
    "id": 163,
    "section": 9,
    "topic": "MD5 & SHA Status",
    "question": "Which statement accurately reflects the cryptographic security status of MD5, SHA-1, SHA-2, and SHA-3?",
    "options": [
      "MD5 and SHA-1 are both collision-resistant and recommended for new certificates; SHA-2 and SHA-3 are broken",
      "SHA-2 and SHA-3 are symmetric block ciphers rather than hash functions",
      "MD5 and SHA-1 have known practical collision attacks (SHA-1 collision demonstrated in 2017), whereas SHA-2 (e.g., SHA-256/SHA-512) and SHA-3 (different construction) remain secure",
      "MD5's one-way property is completely broken, while SHA-1 has no known weaknesses"
    ],
    "answer": 2,
    "explanation": "MD5's collision resistance is broken (though its one-way property is not broken), and SHA-1 suffered a practical collision attack in 2017. SHA-2 (SHA-256, SHA-512) and SHA-3 (released 2015 with a different sponge construction) have no significant attacks."
  },
  {
    "id": 164,
    "section": 9,
    "topic": "One-Time Pad",
    "question": "In a One-Time Pad encrypting plaintext `M = 0110 1001` with key `K = 1011 0101` via bitwise XOR (`C = K XOR M`), what is the ciphertext `C`, and what is the primary practical drawback of One-Time Pad?",
    "options": [
      "`C = 1101 1100`; XOR cannot be reversed during decryption",
      "`C = 1101 1100`; the key `K` must be as long as the message and can never be reused",
      "`C = 0010 0001`; the key `K` is fixed at 56 bits",
      "`C = 1111 1101`; One-Time Pad requires a public-key Certificate Authority"
    ],
    "answer": 1,
    "explanation": "Bitwise XOR of `0110 1001` and `1011 0101` gives `1101 1100`. While theoretically unbreakable when used properly, a One-Time Pad is impractical at scale because the shared key must be at least as long as the plaintext and strictly used only once."
  },
  {
    "id": 165,
    "section": 9,
    "topic": "DES vs AES Block Ciphers",
    "question": "How do DES and AES compare in block size and key size?",
    "options": [
      "DES uses a 64-bit block and 56-bit key (replaced by AES in 2001); AES uses a 128-bit block with 128-, 192-, or 256-bit key options",
      "DES encrypts bit-by-bit without blocks; AES uses variable block sizes up to 64 KB",
      "DES uses a 128-bit block and 256-bit key; AES uses a 64-bit block and 56-bit key",
      "Both DES and AES are asymmetric public-key algorithms"
    ],
    "answer": 0,
    "explanation": "DES has a 64-bit block and vulnerable 56-bit key (strengthened somewhat by Triple DES). AES (NIST standard since 2001) uses a 128-bit block with 128-, 192-, or 256-bit keys, making brute force infeasible."
  },
  {
    "id": 166,
    "section": 9,
    "topic": "ECB vs CBC Modes",
    "question": "Why is Electronic Codebook (ECB) mode unsuitable for encrypting files or images, and how does Cipher Block Chaining (CBC) fix this?",
    "options": [
      "ECB requires an Initialization Vector (IV), whereas CBC does not",
      "ECB is slower than RSA; CBC eliminates the need for a secret key",
      "ECB encrypts each identical plaintext block independently to the exact same ciphertext block (leaking structural patterns); CBC XORs each plaintext block with the previous ciphertext block (and a random IV for block 1) so identical plaintext blocks yield different ciphertexts",
      "ECB can only encrypt 1 byte at a time; CBC requires no padding"
    ],
    "answer": 2,
    "explanation": "In ECB mode, repeated plaintext blocks produce identical ciphertext blocks—preserving visible patterns (like outlines in an encrypted bitmap). CBC chains each block with the prior ciphertext block and starts with an IV so identical blocks encrypt completely differently."
  },
  {
    "id": 167,
    "section": 9,
    "topic": "Block Cipher Padding",
    "question": "When encrypting a 120-bit message using AES-128 (128-bit block size), why can't we simply pad the last 8 bits with all zeros (`00000000`)?",
    "options": [
      "AES cannot mathematically encrypt zero bits",
      "The receiver would not be able to unambiguously distinguish trailing zero padding bits from genuine trailing zero bits belonging to the original message",
      "Zero-padding doubles the ciphertext size for every block",
      "CBC mode forbids messages shorter than 1024 bits"
    ],
    "answer": 1,
    "explanation": "If you pad simply with zeros, a message `M` ending in `0` and `M0` or `M00` become indistinguishable after decryption—so unambiguous padding schemes (e.g., PKCS#7, which encodes the number of pad bytes) are required."
  },
  {
    "id": 168,
    "section": 9,
    "topic": "RSA Key Generation Math",
    "question": "In RSA with primes `p = 7` and `q = 11`, we choose public exponent `e = 7`. What are the modulus `n`, Euler's totient `(p-1)(q-1)`, and the private key `d` satisfying `d * e = 1 mod (p-1)(q-1)` (with `0 < d < 60`)?",
    "options": [
      "`n = 77`, `(p-1)(q-1) = 77`, `d = 11`",
      "`n = 77`, `(p-1)(q-1) = 60`, `d = 43`",
      "`n = 60`, `(p-1)(q-1) = 77`, `d = 43`",
      "`n = 77`, `(p-1)(q-1) = 60`, `d = 17`"
    ],
    "answer": 1,
    "explanation": "`n = p * q = 7 * 11 = 77`, and `(p-1)(q-1) = 6 * 10 = 60`. Since `gcd(7, 60) = 1`, `e = 7` is valid. Testing multiples of 60 plus 1: `5 * 60 + 1 = 301`, and `301 / 7 = 43`, so `7 * 43 = 301 ≡ 1 (mod 60)`, giving `d = 43`."
  },
  {
    "id": 169,
    "section": 9,
    "topic": "RSA Encryption Math",
    "question": "Using RSA public key `(n = 65, e = 5)` (from `p = 5, q = 13`), what is the ciphertext `C = M^e mod n` when encrypting plaintext message `M = 4`?",
    "options": [
      "29",
      "61",
      "49",
      "16"
    ],
    "answer": 2,
    "explanation": "Compute `C = 4^5 mod 65`. First, `4^3 = 64 ≡ -1 (mod 65)`. Then `4^5 = 4^3 * 4^2 ≡ (-1) * 16 = -16 ≡ 65 - 16 = 49 (mod 65)`. (Equivalently, `4^5 = 1024 = 15 * 65 + 49`.)"
  },
  {
    "id": 170,
    "section": 9,
    "topic": "RSA Digital Signatures",
    "question": "How does Alice create an RSA digital signature `s` for a message `m`, how does Bob verify it, and why is `H(m)` signed instead of raw `m`?",
    "options": [
      "Alice computes `s = H(m)^d mod n` using her private key `d`; Bob verifies `s^e mod n == H(m)` using Alice's public key `(n, e)`. Hashing `m` first shrinks long messages and avoids raw `m` vs `m + n` signature ambiguity",
      "Alice computes `s = m * d`; Bob divides by `e`",
      "Alice encrypts `m` with AES; Bob decrypts with SHA-256",
      "Alice computes `s = H(m)^e mod n`; Bob checks `s^d = H(m) mod n`"
    ],
    "answer": 0,
    "explanation": "To sign, Alice applies her **private** key `d` to the message digest: `s = H(m)^d mod n`. Anyone with Alice's **public** key `(n, e)` verifies `s^e ≡ H(m) (mod n)`. Signing the hash `H(m)` is fast for large documents and prevents `m` and `m + n` from sharing the same raw signature."
  },
  {
    "id": 171,
    "section": 9,
    "topic": "Hybrid Secure Email",
    "question": "In a hybrid secure email scheme (combining AES and RSA), how does Alice send a confidential message `m` to Bob?",
    "options": [
      "Alice encrypts the entire message `m` directly with Bob's RSA private key `d`",
      "Alice generates a fresh symmetric AES key `K`, encrypts `m` with AES using `K`, encrypts `K` with Bob's RSA public key `e`, and sends both `AES_K(m)` and `RSA_e(K)` to Bob",
      "Alice sends `K` in plaintext and hashes `m` with MD5",
      "Alice encrypts `m` with her own RSA public key so Bob can decrypt it with his public key"
    ],
    "answer": 1,
    "explanation": "Public-key encryption (RSA) is computationally expensive for large payloads, while symmetric encryption (AES) is fast. Hybrid encryption uses AES with a random session key `K` for the message body, and uses Bob's RSA public key `e` only to protect `K`. Bob uses his RSA private key `d` to recover `K`, then AES-decrypts `m`."
  },
  {
    "id": 172,
    "section": 9,
    "topic": "Diffie-Hellman Math & Security",
    "question": "In a Diffie-Hellman key exchange with small public parameters `p = 11` and `g = 2`, an eavesdropper captures Alice's public value `A = g^x mod 11 = 9` and Bob's public value `B = g^y mod 11 = 8`. By solving the discrete logarithm on these small numbers, what is the shared secret key `g^(xy) mod 11`?",
    "options": [
      "2",
      "7",
      "6",
      "3"
    ],
    "answer": 3,
    "explanation": "Find `y` such that `2^y ≡ 8 (mod 11)`: `2^3 = 8`, so `y = 3` (and similarly `2^6 = 64 ≡ 9 mod 11`, so `x = 6`). The shared key is `A^y mod 11 = 9^3 mod 11 = 729 mod 11 = 3` (or `(-2)^3 = -8 ≡ 3 mod 11`). Real Diffie-Hellman uses huge primes `p` so finding `x` or `y` is infeasible under the Discrete Logarithm Assumption."
  },
  {
    "id": 173,
    "section": 9,
    "topic": "PKI, MITM & Certificates",
    "question": "What fundamental vulnerability does a Public Key Infrastructure (PKI) with Certificate Authorities (CAs) and X.509 digital certificates solve?",
    "options": [
      "It prevents Man-in-the-Middle (MITM) key substitution by binding an entity's identity (e.g., hostname) to its public key via a trusted CA's digital signature",
      "It prevents Wi-Fi multipath fading",
      "It increases the IPv4 address space to 128 bits",
      "It replaces the need for symmetric encryption inside TLS"
    ],
    "answer": 0,
    "explanation": "Without PKI, an attacker can intercept and substitute their own public key (MITM attack) because Bob cannot verify who actually owns a raw public key. A CA verifies ownership and signs an X.509 certificate binding `(identity, public key)`; browsers verify certificates using pre-installed self-signed Root CA certificates."
  },
  {
    "id": 174,
    "section": 9,
    "topic": "TLS Handshake & Keys",
    "question": "In Transport Layer Security (TLS) running over TCP, which statement accurately describes the handshake and key-derivation flow?",
    "options": [
      "TLS operates inside IP routers and hides source/destination IP addresses",
      "TLS provides confidentiality only, without message integrity or server authentication",
      "TLS runs before the TCP 3-way handshake and uses RSA to encrypt every data record directly",
      "After TCP connects, the TLS handshake negotiates cipher/MAC/key-exchange algorithms, verifies the server's X.509 certificate (expiry, CA signature, hostname match), derives pre-master -> master -> session keys via public-key exchange, and switches to symmetric encryption for TLS records"
    ],
    "answer": 3,
    "explanation": "TLS runs over an established TCP connection to provide confidentiality, integrity, and authentication. During the handshake, the client validates the server's certificate and negotiates crypto parameters, then derives pre-master -> master -> symmetric session keys for fast encrypted/authenticated record transfer."
  },
  {
    "id": 175,
    "section": 9,
    "topic": "IPsec Modes & Protocols",
    "question": "How do IPsec's two modes (Transport vs Tunnel) and two protocols (AH vs ESP) differ?",
    "options": [
      "Transport mode encapsulates the entire IP header; Tunnel mode leaves payloads unencrypted. AH provides confidentiality, whereas ESP does not",
      "Tunnel mode works only with UDP; Transport mode works only with ICMP",
      "Transport mode encrypts/authenticates only the datagram payload; Tunnel mode encapsulates the entire original IP datagram inside a new IP header. AH provides authentication + integrity only (no confidentiality), whereas ESP provides confidentiality, authentication, and integrity",
      "Both AH and ESP run at the Application layer over TCP port 443"
    ],
    "answer": 2,
    "explanation": "IPsec protects IP datagrams (both user and control traffic). Transport mode protects only the IP payload; Tunnel mode protects the entire original IP datagram and prepends a new outer IP header (used in VPN gateways). ESP adds confidentiality on top of authentication/integrity and is far more widely used than AH."
  },
  {
    "id": 176,
    "section": 9,
    "topic": "IPsec SA, SPI & Replay Protection",
    "question": "In IPsec ESP, what are the roles of the Security Parameter Index (SPI), the Sequence Number field, and the SPD vs SAD databases?",
    "options": [
      "SPI stores the TCP port number; Sequence Numbers measure RTT; SPD stores DNS records while SAD stores ARP tables",
      "SPI identifies the Security Association (SA) in the receiver's SAD; Sequence Numbers thwart packet replay attacks; SPD specifies 'what' policy applies to traffic while SAD stores 'how' (keys/algorithms) for active SAs",
      "SPI encrypts the payload; Sequence Numbers replace IPv4 TTL; SPD and SAD are identical backups of the routing table",
      "SPI is a symmetric AES key sent in plaintext; Sequence Numbers prevent SYN floods; SPD is used only by firewalls"
    ],
    "answer": 1,
    "explanation": "IPsec is connection-oriented via directional Security Associations (SAs) established manually or via IKE (using PSK or PKI). The SPD decides *what* policy to apply, the SAD stores *how* (keys, ciphers, SPI), the SPI lets the receiver look up the SA, and incrementing sequence numbers reject replayed packets."
  },
  {
    "id": 177,
    "section": 9,
    "topic": "Stateless Packet-Filtering Firewalls",
    "question": "An administrator configures a stateless packet-filtering firewall to **drop all incoming TCP segments with `ACK = 0`** (`! --tcp-flags ACK ACK -j DROP`). What is the practical effect of this rule?",
    "options": [
      "It prevents external hosts from initiating new TCP connections into the internal network (blocking inbound SYNs, which have `ACK = 0`), while still allowing internal hosts to initiate outbound TCP connections and receive replies (which have `ACK = 1`)",
      "It inspects HTTP payload strings for malware signatures",
      "It blocks all traffic in both directions, including internal users browsing the web",
      "It allows incoming Telnet connections on port 23 but blocks outgoing HTTP"
    ],
    "answer": 0,
    "explanation": "The first packet of a TCP handshake is a SYN with `ACK = 0`, whereas the server's SYN-ACK and all subsequent segments carry `ACK = 1`. Dropping inbound `ACK = 0` packets stops outsiders from starting new inbound TCP sessions while letting internal clients connect out and receive replies."
  },
  {
    "id": 178,
    "section": 9,
    "topic": "Firewall ACL Evaluation",
    "question": "How does a stateless firewall evaluate an Access Control List (ACL) table containing multiple `(action, condition)` rules ending in a `deny all` rule?",
    "options": [
      "It evaluates rules strictly from top to bottom and applies the action of the first matching rule (falling through to `deny all` if none match)",
      "It evaluates only the bottom rule unless the packet is UDP",
      "It merges all matching rules by taking the union of their port numbers",
      "It evaluates rules in random order until a `deny` rule matches"
    ],
    "answer": 0,
    "explanation": "Firewall ACLs are processed sequentially from top to bottom; the first rule whose header conditions (src/dst IP, protocol, ports, TCP flags) match the packet dictates whether it is allowed or dropped, with a catch-all `deny all` at the bottom."
  },
  {
    "id": 179,
    "section": 9,
    "topic": "Stateful Firewall Connection Tracking",
    "question": "In a stateful firewall using connection tracking, what do the four connection states `NEW`, `ESTABLISHED`, `RELATED`, and `INVALID` represent?",
    "options": [
      "`NEW`: expired certificate; `ESTABLISHED`: Root CA; `RELATED`: IPsec AH; `INVALID`: AES padding",
      "`NEW`: starting flow seen in one direction only; `ESTABLISHED`: active two-way communication; `RELATED`: a secondary flow linked to an existing connection (e.g., FTP data tied to FTP control); `INVALID`: packet not conforming to expected connection behavior",
      "`NEW`: first hop; `ESTABLISHED`: final hop; `RELATED`: multicast; `INVALID`: TTL > 64",
      "`NEW`: DNS query; `ESTABLISHED`: ARP reply; `RELATED`: ICMP ping; `INVALID`: any UDP packet"
    ],
    "answer": 1,
    "explanation": "Unlike stateless filters, stateful firewalls track ongoing flows (IPs, ports, sequence numbers) and tag packets as `NEW` (one-way start), `ESTABLISHED` (two-way traffic seen), `RELATED` (associated secondary stream like FTP data), or `INVALID` (anomalous/unexpected packet)."
  },
  {
    "id": 180,
    "section": 9,
    "topic": "Intrusion Detection Systems (IDS)",
    "question": "What capabilities distinguish an Intrusion Detection System (IDS) from a traditional packet-filtering firewall?",
    "options": [
      "An IDS functions solely as a DHCP server inside the DMZ",
      "An IDS replaces TLS encryption by hashing every packet with MD5",
      "An IDS performs deep packet inspection (scanning packet payloads against known attack/malware signatures) and correlates patterns across multiple packets and sessions (such as port scans, network mapping, and DoS attacks)",
      "An IDS operates exclusively on Layer-2 MAC addresses and cannot read IP headers"
    ],
    "answer": 2,
    "explanation": "Packet filters inspect only TCP/IP headers without cross-session correlation. An IDS goes deeper—performing deep packet inspection on application payloads to spot attack strings and correlating multi-session behaviors like port scanning, network mapping, and DoS floods (often deployed with multiple sensors around the DMZ and internal network)."
  }
];
