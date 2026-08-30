export const SIMULATION_STAGES = [
  {
    id: 1,
    name: 'Request Created',
    displayName: 'Request Created',
    node: 'USER DEVICE',
    action: 'create_request',
    simpleExplanation:
      'Your device creates a request. When you click a link or type a URL, your browser prepares an HTTP request containing what you want to access.',
    technicalExplanation:
      'The browser constructs an HTTP GET request with headers (User-Agent, Accept, Host) and sends it to the network stack via the operating system\'s socket API. The request is queued in the TCP/IP stack awaiting transmission.',
    packetCount: 0,
    latency: 0,
    hops: 0,
    nextDestination: 'ROUTER',
    duration: 2000,
  },
  {
    id: 2,
    name: 'Data Becomes Packets',
    displayName: 'Packet Creation',
    node: 'USER DEVICE',
    action: 'create_packets',
    simpleExplanation:
      'Large pieces of information are broken into smaller packets so they can travel efficiently through the network.',
    technicalExplanation:
      'The TCP layer segments the data into Maximum Transmission Unit (MTU) sized packets (typically 1500 bytes). Each packet receives a sequence number, checksum, and header information for reliable delivery.',
    packetCount: 8,
    latency: 1,
    hops: 0,
    nextDestination: 'ROUTER',
    duration: 2500,
  },
  {
    id: 3,
    name: 'Router',
    displayName: 'Router Forwarding',
    node: 'ROUTER',
    action: 'router_forward',
    simpleExplanation:
      'Your router decides where the packets should go next. It acts as the gateway between your home network and the wider internet.',
    technicalExplanation:
      'The router examines the destination IP address in each packet\'s header and consults its routing table. It performs Network Address Translation (NAT), replacing your private IP with the public IP before forwarding to the ISP.',
    packetCount: 8,
    latency: 3,
    hops: 1,
    nextDestination: 'FIREWALL',
    duration: 2200,
  },
  {
    id: 4,
    name: 'Firewall',
    displayName: 'Firewall Security',
    node: 'FIREWALL',
    action: 'firewall_check',
    simpleExplanation:
      'The firewall checks if your packets are allowed to pass through. It filters traffic based on security rules to protect the network.',
    technicalExplanation:
      'The firewall inspects packet headers against rule sets (ACLs, stateful inspection). It checks source/destination IPs, ports, and protocols. Malicious or unauthorized traffic is blocked while legitimate requests are forwarded.',
    packetCount: 8,
    latency: 4,
    hops: 2,
    nextDestination: 'ISP',
    duration: 2000,
  },
  {
    id: 5,
    name: 'ISP',
    displayName: 'ISP Network',
    node: 'ISP',
    action: 'isp_routing',
    simpleExplanation:
      'Your Internet Service Provider receives your packets and routes them through their network infrastructure toward the destination.',
    technicalExplanation:
      'ISP routers use BGP (Border Gateway Protocol) to determine the best path. Traffic moves through backbone networks, regional routers, and exchange points. ISP may apply QoS (Quality of Service) policies for traffic prioritization.',
    packetCount: 8,
    latency: 6,
    hops: 3,
    nextDestination: 'CDN',
    duration: 2500,
  },
  {
    id: 6,
    name: 'DNS',
    displayName: 'DNS Lookup',
    node: 'ISP',
    action: 'dns_lookup',
    simpleExplanation:
      'DNS converts a human-readable domain name into an IP address. Think of it as the internet\'s phone book.',
    technicalExplanation:
      'A DNS resolver queries recursive nameservers, starting from the root DNS server, then TLD server, then authoritative nameserver. The response returns an A record mapping the domain to an IPv4 address (e.g., 93.184.216.34).',
    packetCount: 8,
    latency: 8,
    hops: 4,
    nextDestination: 'CDN',
    duration: 2800,
  },
  {
    id: 7,
    name: 'CDN',
    displayName: 'CDN Edge',
    node: 'CDN',
    action: 'cdn_routing',
    simpleExplanation:
      'Content Delivery Network nodes cache content closer to users. Your request may be served from a nearby edge server instead of the origin.',
    technicalExplanation:
      'CDNs use anycast routing to direct requests to the nearest edge server. Cached static content (images, CSS, JS) is served with low latency. Dynamic requests are forwarded to origin servers with improved performance.',
    packetCount: 8,
    latency: 12,
    hops: 5,
    nextDestination: 'INTERNET',
    duration: 2500,
  },
  {
    id: 8,
    name: 'Internet Journey',
    displayName: 'Internet Hops',
    node: 'INTERNET',
    action: 'internet_hops',
    simpleExplanation:
      'Your packets travel through multiple network nodes across the internet, hopping from router to router until they reach the destination.',
    technicalExplanation:
      'Each hop represents a router along the path determined by BGP (Border Gateway Protocol) routing. Traceroute would show each intermediate node. Packets may take different paths due to load balancing and network conditions.',
    packetCount: 8,
    latency: 24,
    hops: 11,
    nextDestination: 'LOAD BALANCER',
    duration: 3500,
  },
  {
    id: 9,
    name: 'Load Balancer',
    displayName: 'Load Balancing',
    node: 'LOAD BALANCER',
    action: 'load_balance',
    simpleExplanation:
      'The load balancer distributes incoming traffic across multiple servers to ensure no single server gets overwhelmed.',
    technicalExplanation:
      'Load balancers use algorithms (round-robin, least connections, IP hash) to distribute requests. They perform health checks on backend servers and can route traffic based on server capacity, geographic location, or content type.',
    packetCount: 8,
    latency: 26,
    hops: 12,
    nextDestination: 'SERVER',
    duration: 2200,
  },
  {
    id: 10,
    name: 'Server',
    displayName: 'Server Arrival',
    node: 'SERVER',
    action: 'server_receive',
    simpleExplanation:
      'Your request has reached the destination server. The server receives and reassembles your packets.',
    technicalExplanation:
      'The server\'s network interface receives the TCP segments, which are reassembled in order using sequence numbers. The HTTP server (e.g., Nginx, Apache) parses the request and routes it to the appropriate handler.',
    packetCount: 8,
    latency: 26,
    hops: 12,
    nextDestination: 'SERVER',
    duration: 2200,
  },
  {
    id: 11,
    name: 'Processing',
    displayName: 'Server Processing',
    node: 'SERVER',
    action: 'server_process',
    simpleExplanation:
      'The server processes your request — fetching data, running code, or retrieving files — to prepare a response.',
    technicalExplanation:
      'The application server executes business logic: database queries, template rendering, API calls. Response data is generated and passed back through the HTTP layer, then segmented into TCP packets for the return journey.',
    packetCount: 8,
    latency: 26,
    hops: 12,
    nextDestination: 'USER DEVICE',
    duration: 2500,
  },
  {
    id: 12,
    name: 'Response',
    displayName: 'Response Return',
    node: 'INTERNET',
    action: 'response_return',
    simpleExplanation:
      'The server sends response packets back through the internet, CDN, ISP, firewall, and router to your device.',
    technicalExplanation:
      'Response packets follow the reverse path (often asymmetric routing). TCP acknowledgments confirm receipt. The browser\'s rendering engine begins processing HTML, CSS, and JavaScript as packets arrive.',
    packetCount: 8,
    latency: 26,
    hops: 12,
    nextDestination: 'USER DEVICE',
    duration: 3500,
  },
  {
    id: 13,
    name: 'Complete',
    displayName: 'Complete',
    node: 'USER DEVICE',
    action: 'complete',
    simpleExplanation:
      'All data has been delivered! Your browser renders the page and you see the result of your click.',
    technicalExplanation:
      'TCP connection may remain open (keep-alive) or close gracefully with a FIN handshake. The fully assembled HTTP response is parsed, resources are fetched, and the DOM is constructed for display.',
    packetCount: 8,
    latency: 26,
    hops: 12,
    nextDestination: null,
    duration: 2000,
  },
]

export const NETWORK_NODES = [
  { id: 'device', label: 'USER DEVICE', icon: 'Monitor' },
  { id: 'router', label: 'ROUTER', icon: 'Router' },
  { id: 'firewall', label: 'FIREWALL', icon: 'Shield' },
  { id: 'isp', label: 'ISP', icon: 'Building2' },
  { id: 'cdn', label: 'CDN', icon: 'Globe' },
  { id: 'internet', label: 'INTERNET', icon: 'Globe' },
  { id: 'loadbalancer', label: 'LOAD BALANCER', icon: 'Scale' },
  { id: 'server', label: 'SERVER', icon: 'Server' },
]

export const INTERNET_HOP_NODES = [
  { id: 'hop1', label: 'Router A' },
  { id: 'hop2', label: 'Router B' },
  { id: 'hop3', label: 'Router C' },
  { id: 'hop4', label: 'Router D' },
  { id: 'hop5', label: 'Router E' },
  { id: 'hop6', label: 'Router F' },
]

export const TOTAL_STAGES = SIMULATION_STAGES.length

export const DEFAULT_STATS = {
  packets: 0,
  hops: 0,
  latency: 0,
  packetLoss: 0,
}

export const FINAL_STATS = {
  packets: 8,
  hops: 12,
  latency: 26,
  packetLoss: 0,
}
