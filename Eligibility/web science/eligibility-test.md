---
# yaml-language-server: $schema=schemas\page.schema.json
Object type:
    - Page
Backlinks:
    - web-science-assignments.md
Creation date: "2026-12-18T00:45:36Z"
Created by:
    - Atharva
Links:
    - files\routingtable.png
    - files\graph.png
    - files\graph_matrix.png
    - files\graph_matrix_1.png
    - files\degree.png
Emoji: "\U0001F31F"
id: bafyreibctiiqwk56l35xnzi2midx3sqckqc5ihimt7tyxuz6cyakgs4gty
---
# Eligibility Test   
### Multiple Choice Questions   
<details>
<summary>Q: Ethernet Collision What happens when an Ethernet collision is detected in a traditional half-duplex network?</summary>

| Option   <br> |                                                                                 Answer   <br> |
|:--------------|:----------------------------------------------------------------------------------------------|
|      A   <br> |                                    The devices permanently disconnect from the network   <br> |
|      B   <br> |                                     The router assigns new IP addresses to the devices   <br> |
|      C   <br> |                      The switch immediately forwards both frames to their destinations   <br> |
|  **D**   <br> | **The devices stop transmitting, wait for a random backoff time, and then retransmit**   <br> |

<details>
<summary>Explanation</summary>

Traditional half-duplex Ethernet uses **CSMA/CD** (Carrier Sense Multiple Access with Collision Detection) to manage access to a shared medium:   
1. **Detection & Jam Signal:** When two devices transmit at the same time, their signals interfere. The transmitting devices detect the collision, immediately stop sending the frame, and broadcast a short **jam signal** so all other devices on the segment know a collision occurred.   
2. **Binary Exponential Backoff:** Each colliding device waits for a random number of slot times chosen uniformly from $\{0, 1, \dots, 2^k - 1\}$, where $k$ is the number of consecutive collisions (typically capped at $k = 10$).   
3. **Retransmission:** Once the backoff timer expires, the device listens to the channel again and retransmits the frame when the medium is idle.   
   
**Why the other options are wrong:**   
- **A:** Collisions are a normal part of shared-medium Ethernet; devices only abort a frame after repeated failures (typically 16 attempts), without disconnecting from the network.   
- **B:** Ethernet operates at Layer 2 (Data Link), whereas IP addressing and routers operate at Layer 3 (Network).   
- **C:** Collided frames are corrupted and discarded, not forwarded.   

</details>


</details>

<details>
<summary>Q: Physical connection Consider a 40-meter cable in a 1GBps network. If you have to transfer 12 MB of data through it, how much time would it take for the first bit to arrive? If you need to use speed of light - consider it equal to $3 \times 10^8$.</summary>

| Option   <br> |                    Answer   <br> |
|:--------------|:---------------------------------|
|      A   <br> |     $1.30 \times 10^{-7}$   <br> |
|      B   <br> |     $1.33 \times 10^{-8}$   <br> |
|      C   <br> |     $1.20 \times 10^{-7}$   <br> |
|  **D**   <br> | **$1.33 \times 10^{-7}$**   <br> |

<details>
<summary>Explanation</summary>

The time it takes for the **first bit** to travel from sender to receiver is the **propagation delay** ($t\_{\text{prop}}$), which depends only on the cable length ($d$) and the propagation speed ($v$):   
$t\_{\text{prop}} = \frac{d}{v} = \frac{40\text{ m}}{3 \times 10^8\text{ m/s}} = \frac{4}{3} \times 10^{-7}\text{ s} \approx 1.33 \times 10^{-7}\text{ s}$   
**Note on the extra numbers:** The 1 GBps bandwidth and 12 MB file size are distractors here—they determine the **transmission delay** (how long it takes to push the entire 12 MB onto the wire), not how long the first bit takes to cross the 40-meter cable.   

</details>


</details>

<details>
<summary>Q: Ethernet Frames Which field in an Ethernet frame is used to identify the protocol encapsulated in the payload?</summary>

| Option   <br> |                     Answer   <br> |
|:--------------|:----------------------------------|
|      A   <br> |    Destination MAC Address   <br> |
|      B   <br> | Frame Check Sequence (FCS)   <br> |
|      C   <br> |                   Preamble   <br> |
|  **D**   <br> |              **EtherType**   <br> |

<details>
<summary>Explanation</summary>

In an Ethernet II frame, the **EtherType** is a 2-byte (16-bit) field that specifies which higher-layer protocol is carried in the payload, allowing the receiving device to pass the data to the right protocol handler. Common values include:   
- `0x0800` — IPv4   
- `0x86DD` — IPv6   
- `0x0806` — ARP   
   
**Why the other options are wrong:**   
- **A (Destination MAC Address):** Identifies the hardware address of the intended recipient on the local network segment.   
- **B (Frame Check Sequence):** A 4-byte CRC (Cyclic Redundancy Check) trailer used to detect whether the frame was corrupted in transit.   
- **C (Preamble):** A 7-byte sequence of alternating 1s and 0s used to synchronize the receiver's clock before the frame data begins.   

</details>


</details>

<details>
<summary>Q: IP What happens when an IPv4 router receives a packet whose destination IP address is not in its directly connected networks?</summary>

| Option   <br> |                                                                       Answer   <br> |
|:--------------|:------------------------------------------------------------------------------------|
|      A   <br> |                   The router broadcasts the packet to all connected devices.   <br> |
|      B   <br> |               The router sends the packet directly to the application layer.   <br> |
|      C   <br> | The router converts the destination IP address into a MAC address using DNS.   <br> |
|  **D**   <br> |           **The router checks its routing table to determine the next hop.**   <br> |

<details>
<summary>Explanation</summary>

When an IPv4 router receives a packet destined for a remote network, it looks up the destination IP address in its **routing table** using **longest-prefix matching** to determine the best outgoing interface and **next-hop** router. If no specific route matches, it forwards the packet to its **default gateway** (`0.0.0.0/0`) if one is configured; otherwise, it drops the packet and typically returns an ICMP *Destination Unreachable* message.   
**Why the other options are wrong:**   
- **A:** Routers separate broadcast domains and do not flood or broadcast unicast packets to all connected devices.   
- **B:** Routers operate at Layer 3 (Network Layer) and forward transit packets based on IP headers without passing the payload up to the Application Layer.   
- **C:** DNS translates domain names to IP addresses, not IP addresses to MAC addresses. Resolving an IP to a MAC address on a local link is handled by **ARP**, which is only used to find the MAC address of the next hop after the routing table lookup.   

</details>


</details>

<details>
<summary>Q: Network Classes Which of the following mappings are true for the class ranges of network IDs?</summary>

| Option   <br> |                      Answer   <br> |
|:--------------|:-----------------------------------|
|  **A**   <br> |   **193.221.7.0 → Class C**   <br> |
|  **B**   <br> |    **142.5.7.56 → Class B**   <br> |
|  **C**   <br> |      **25.0.0.1 → Class A**   <br> |
|      D   <br> |         130.0.0.1 → Class A   <br> |

<details>
<summary>Explanation</summary>

In classful IPv4 addressing, the class of an IP address is determined by the value of its **first octet** (or its leading bits):   
|       Class   <br> |             First Octet Range   <br> | Leading Bits   <br> |
|:-------------------|:-------------------------------------|:--------------------|
| **Class A**   <br> | $0 - 127$ (usable: $1 - 126$)   <br> |          `0`   <br> |
| **Class B**   <br> |                   $128 - 191$   <br> |         `10`   <br> |
| **Class C**   <br> |                   $192 - 223$   <br> |        `110`   <br> |
| **Class D**   <br> |                   $224 - 239$   <br> |       `1110`   <br> |
| **Class E**   <br> |                   $240 - 255$   <br> |       `1111`   <br> |

Checking each option:   
- A (**`193.221.7.0`):** First octet is $193 \in [192, 223]$ → **Class C (True)**   
- B (**`142.5.7.56`):** First octet is $142 \in [128, 191]$ → **Class B (True)**   
- C (**`25.0.0.1`):** First octet is $25 \in [0, 127]$ → **Class A (True)**   
- D (**`130.0.0.1`):** First octet is $130 \in [128, 191]$ → **Class B, not Class A (False)**   

</details>


</details>

<details>
<summary>Q: TCP/IP model Which of the following statements about the TCP/IP model are correct?</summary>

| Option   <br> |                                                                                         Answer   <br> |
|:--------------|:------------------------------------------------------------------------------------------------------|
|  **A**   <br> | **The Transport layer provides communication between processes running on different devices.**   <br> |
|      B   <br> |     The Internet layer is responsible for transmitting Ethernet frames within a local network.   <br> |
|      C   <br> |                The Link layer is responsible for establishing TCP connections between devices.   <br> |
|  **D**   <br> |                       **The Application layer includes protocols such as HTTP, FTP, and DNS.**   <br> |

<details>
<summary>Explanation</summary>

The TCP/IP model is organized into four layers, each with a distinct role:   
- **A (Correct):** The **Transport layer** (TCP, UDP) handles end-to-end, **process-to-process** communication between applications running on different hosts using port numbers.   
- **D (Correct):** The **Application layer** contains high-level protocols that user applications interact with directly, including **HTTP**, **FTP**, **DNS**, and **SMTP**.   
   
**Why the other options are wrong:**   
- **B:** Transmitting Ethernet frames within a local network is the job of the **Link layer** (Network Access layer). The **Internet layer** (IP) is responsible for logical addressing and routing packets *between* different networks.   
- **C:** Establishing and managing TCP connections is handled by the **Transport layer**, not the Link layer.   

</details>


</details>

<details>
<summary>Q: Three-way hand-shake What is the correct sequence of messages exchanged during the TCP three-way handshake to establish a connection?</summary>

| Option   <br> |                      Answer   <br> |
|:--------------|:-----------------------------------|
|      A   <br> |         SYN-ACK → ACK → SYN   <br> |
|      B   <br> |             SYN → ACK → FIN   <br> |
|      C   <br> |         ACK → SYN → SYN-ACK   <br> |
|  **D**   <br> |     **SYN → SYN-ACK → ACK**   <br> |

<details>
<summary>Explanation</summary>

The **TCP three-way handshake** establishes a reliable connection and synchronizes sequence numbers between a client and a server in three steps:   
1. **SYN (Client → Server):** The client initiates the connection by sending a segment with the `SYN` flag set and an initial sequence number ($x$).   
2. **SYN-ACK (Server → Client):** The server responds with both `SYN` and `ACK` flags set, acknowledging the client's sequence number ($x + 1$) and sending its own initial sequence number ($y$).   
3. **ACK (Client → Server):** The client sends an `ACK` segment acknowledging the server's sequence number ($y + 1$). Once received, the connection is established and data transfer can begin.   
   
**Why the other options are wrong:**   
- **A & C:** A connection cannot start with `SYN-ACK` or `ACK` because nothing has been synchronized or sent to acknowledge yet.   
- **B:** `FIN` is used to *terminate* a TCP connection (during the four-way teardown), not to establish one.   

</details>


</details>

<details>
<summary>Q: Well-formed XML What are the requirements for an XML document to be considered well-formed?</summary>

| Option   <br> |                                                                       Answer   <br> |
|:--------------|:------------------------------------------------------------------------------------|
|  **A**   <br> |                       **The document must contain exactly one root element**   <br> |
|  **B**   <br> | **Every non-empty XML element must have matching opening and closing tags.**   <br> |
|  **C**   <br> |                                     **XML elements must be properly nested**   <br> |
|  **D**   <br> |                             **Each XML element must have unique attributes**   <br> |

<details>
<summary>Explanation</summary>

All four statements are core syntax rules defined by the **W3C XML 1.0 Specification** for a document to be **well-formed**:   
- **A (Single Root Element):** An XML document must have exactly one top-level root element that contains all other elements.   
- **B (Matching Tags):** Every non-empty element must have a case-sensitive matching opening and closing tag (e.g., `<note>...</note>`). Empty elements may use self-closing syntax (`<br/>`).   
- **C (Proper Nesting):** Elements cannot overlap; a child element opened inside a parent must be closed before the parent closes (e.g., `<a><b></b></a>` is valid, while `<a><b></a></b>` is not).   
- **D (Unique Attributes per Element):** Under the *Unique Att Spec* well-formedness constraint, an attribute name cannot appear more than once within the same element's start-tag (e.g., `<item id="1" id="2"/>` is not well-formed).   
   
(Note: Other well-formedness rules include quoting all attribute values and escaping reserved characters like `<` and *`&`.)*   

</details>


</details>

<details>
<summary>Q: Server-side programming Which of the following statements about server-side programming are correct?</summary>

| Option   <br> |                                                                             Answer   <br> |
|:--------------|:------------------------------------------------------------------------------------------|
|      A   <br> |                   Server-side programming cannot interact directly with databases.   <br> |
|  **B**   <br> |   **Server-side programming can generate dynamic content based on user requests.**   <br> |
|  **C**   <br> |       **Server-side programming can manage user authentication and session data.**   <br> |
|  **D**   <br> | **Server-side code executes on the web server rather than in the user's browser.**   <br> |

<details>
<summary>Explanation</summary>

- **B (Correct):** Server-side scripts (e.g., Node.js, Python, PHP, Java) process incoming HTTP requests and dynamically generate HTML, JSON, or other responses tailored to each user or query.   
- **C (Correct):** Handling sensitive operations like verifying credentials, issuing session tokens/cookies, and enforcing access control is a core responsibility of the server, since client-side code can be inspected and tampered with.   
- **D (Correct):** By definition, server-side code runs on the web server, which then sends only the resulting output (such as rendered HTML or API data) to the user's browser.   
   
**Why the other option is wrong:**   
- **A:** Interacting directly with databases (querying, inserting, updating, and deleting records) is one of the primary functions of server-side programming. It is *client-side* code running in the browser that typically cannot (and should not) connect directly to a backend database.   

</details>


</details>

<details>
<summary>Q: Log plot Which functions appear as straight lines on log-log plots?</summary>

| Option   <br> |                       Answer   <br> |
|:--------------|:------------------------------------|
|  **A**   <br> |             **$f(x) = 10x$**   <br> |
|      B   <br> |                $f(x) = 3s^x$   <br> |
|      C   <br> |          $f(x) = a^{cx + b}$   <br> |
|  **D**   <br> | **$f(x) = x^{\frac{1}{3}}$**   <br> |

<details>
<summary>Explanation</summary>

A function $y = f(x)$ appears as a straight line on a **log-log plot** (plotting $\log y$ against $\log x$) if and only if it is a **power-law function** of the form $y = C \cdot x^k$ (for $C > 0$). Taking the logarithm of both sides gives:   
$\log(y) = k \log(x) + \log(C)$   
This is a linear equation $Y = kX + b$ where $Y = \log(y)$ and $X = \log(x)$, with slope $k$ and intercept $\log(C)$.   
Checking each option:   
- **A ($f(x) = 10x$):** Power law with $C = 10$ and $k = 1$. Taking the log gives $\log(y) = 1 \cdot \log(x) + \log(10)$ → **Straight line (True)**   
- **B ($f(x) = 3s^x$):** Exponential function. Taking the log gives $\log(y) = x\log(s) + \log(3)$, which is linear in $x$ (a straight line on a **semi-log** plot), not in $\log(x)$ → **False**   
- **C ($f(x) = a^{cx + b}$):** Exponential function. Taking the log gives $\log(y) = (c\log a)x + b\log a$, which is also linear in $x$ (**semi-log** plot), not in $\log(x)$ → **False**   
- **D ($f(x) = x^{\frac{1}{3}}$):** Power law with $C = 1$ and $k = \frac{1}{3}$. Taking the log gives $\log(y) = \frac{1}{3}\log(x)$ → **Straight line (True)**   

</details>


</details>

### Network Topology and DNS   
![RoutingTable](files\routingtable.png)    
<details>
<summary>Q: Schematic representation You are given a Routing Table (for Router 1, Router 2, and Router 3). Draw the schematic representation of the network based on the Routing Table.</summary>

**Answer:** The network forms a triangle of 3 routers connected via 3 shared networks (`88.0.0.0`, `141.71.0.0`, `205.30.7.0`), with 2 stub networks (`67.0.0.0` off Router 1 and **`26.0.0.0` off Router 2).**
   
![graph](files\graph.png)    
|                 Network   <br> |       Connected Router(s)   <br> |                                Interface & IP Address   <br> |
|:-------------------------------|:---------------------------------|:-------------------------------------------------------------|
|     **67.0.0.0** (Stub)   <br> |              **Router 1**   <br> |                                   `eth0`: `67.68.3.1`   <br> |
|     **26.0.0.0** (Stub)   <br> |              **Router 2**   <br> |                                    `eth2`: `26.3.2.1`   <br> |
| **141.71.0.0** (Shared)   <br> |   **Router 1 ↔ Router 2**   <br> |   R1 `eth2`: `141.71.20.1` ↔ R2 `eth1`: `141.71.26.3`   <br> |
|   **88.0.0.0** (Shared)   <br> |   **Router 1 ↔ Router 3**   <br> |       R1 `eth1`: `88.4.32.6` ↔ R3 `eth1`: `88.6.32.1`   <br> |
| **205.30.7.0** (Shared)   <br> |   **Router 2 ↔ Router 3**   <br> |     R2 `eth0`: `205.30.7.1` ↔ R3 `eth0`: `205.30.7.2`   <br> |

```
graph NetworkTopology {
    layout=neato;
    overlap=false;
    splines=true;
    node [fontname="Helvetica", fontsize=11];
    edge [fontname="Helvetica", fontsize=9, len=2.2];

    // Routers
    R1 [label="Router 1", shape=box, style="rounded,filled", fillcolor="#DCE6F1", width=1.2];
    R2 [label="Router 2", shape=box, style="rounded,filled", fillcolor="#DCE6F1", width=1.2];
    R3 [label="Router 3", shape=box, style="rounded,filled", fillcolor="#DCE6F1", width=1.2];

    // Networks
    N67  [label="67.0.0.0",   shape=ellipse, style=filled, fillcolor="#F2F2F2"];
    N26  [label="26.0.0.0",   shape=ellipse, style=filled, fillcolor="#F2F2F2"];
    N141 [label="141.71.0.0", shape=ellipse, style=filled, fillcolor="#F2F2F2"];
    N88  [label="88.0.0.0",   shape=ellipse, style=filled, fillcolor="#F2F2F2"];
    N205 [label="205.30.7.0", shape=ellipse, style=filled, fillcolor="#F2F2F2"];

    // Connections with interface & IP labels
    R1 -- N67  [label="eth0\n67.68.3.1"];
    R1 -- N141 [label="eth2\n141.71.20.1"];
    R1 -- N88  [label="eth1\n88.4.32.6"];

    R2 -- N141 [label="eth1\n141.71.26.3"];
    R2 -- N26  [label="eth2\n26.3.2.1"];
    R2 -- N205 [label="eth0\n205.30.7.1"];

    R3 -- N88  [label="eth1\n88.6.32.1"];
    R3 -- N205 [label="eth0\n205.30.7.2"];
}

```

</details>

<details>
<summary>Q: Path of the packet Based on the representation that you created, answer the following question: Show steps in path traversal if a packet is generated from 205.30.7.0 network and reaching to 88.0.0.0 network.</summary>

|                          Option   <br> |                                                                 Answer   <br> |
|:---------------------------------------|:------------------------------------------------------------------------------|
|                               A   <br> |                           205.30.7.0 - R2 - 141.71.0.0 – R3 - 88.0.0.0   <br> |
|                               B   <br> |                                             205.30.7.0 – R2 - 88.0.0.0   <br> |
| **C (Quiz Typo: printed as B)**   <br> |   **205.30.7.0 – R3 - 88.0.0.0** *(printed in quiz as duplicate of B)*   <br> |
|                               D   <br> |                                             205.30.7.0 - R1 - 88.0.0.0   <br> |

<details>
<summary>Explanation</summary>

**Quiz Typo Note:** In the actual assignment, Option C was accidentally overwritten with a duplicate of Option B, so none of the four printed options are technically valid.   
Actual valid paths from `205.30.7.0` to **`88.0.0.0` based on the routing table:**   
1. **Direct (shortest) path:** `205.30.7.0` → **R3** (`eth0: 205.30.7.2` → `eth1: 88.6.32.1`) → `88.0.0.0`   
2. **Alternate path (via R2):** `205.30.7.0` → **R2** (`eth0: 205.30.7.1` → `eth1: 141.71.26.3`) → `141.71.0.0` → **R1** (`eth2: 141.71.20.1` → `eth1: 88.4.32.6`) → `88.0.0.0`   
   
**Why the printed options are all invalid:**   
- **A:** R3 is not connected to `141.71.0.0`.   
- **B (both copies):** R2 is not directly connected to `88.0.0.0`.   
- **D:** R1 is not directly connected to `205.30.7.0`.   

</details>


</details>

<details>
<summary>Q: DNS Lookup Let us assume a client with the following IP address 67.4.5.2 wants to resolve the following domain: coursework.uni-koblenz.de using the DNS. You can further assume the root name server has the IP address of 88.21.4.3 and the name-server for uni-koblenz.de has the IP address 205.30.7.5. Finally, the sub-domain is handled by a name server with the IP of 26.155.36.7. Based on this and your network topology, answer the following: How DNS request can be resolved?</summary>

| Option   <br> |                                                                                                                                                                                                                                       Answer   <br> |
|:--------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|      A   <br> |                             Client asks .de DNS server, then asks .com about the uni-koblenz address, and finally requests the address of the subdomain coursework from .uni-koblenz After that, client can assess coursework.uni-koblenz.de   <br> |
|  **B**   <br> | **Client asks root DNS server for the address of .de, then asks .de about the uni-koblenz address, and finally requests the address of the subdomain coursework from .uni-koblenz. After that, client can assess coursework.uni-koblenz.de**   <br> |
|      C   <br> |                                                                             Client requests the information on coursework.uni-koblenz address from .de and after that send this information to root and visits the coursework.uni-koblenz.de   <br> |
|      D   <br> |                                                                                                                                                              Root DNS server provides the address of coursework.uni-koblenz.de to the client   <br> |

<details>
<summary>Explanation</summary>

DNS resolution works hierarchically from right to left (top-level to subdomain) using **iterative queries**:   
1. Root Server (**`88.21.4.3`):** The client (`67.4.5.2`) queries the root DNS server, which doesn't know the final IP but refers the client to the **`.de` TLD** (Top-Level Domain) name server.   
2. TLD Server (**`.de`):** The client asks the `.de` server for `uni-koblenz.de` and gets referred to the authoritative name server for `uni-koblenz.de` (`205.30.7.5`).   
3. Authoritative Server (**`uni-koblenz.de`):** The client queries `205.30.7.5` for `coursework.uni-koblenz.de`, which resolves/refers it to the subdomain server (`26.155.36.7`), returning the final IP address so the client can access `coursework.uni-koblenz.de`.   
   
**Why the other options are wrong:**   
- **A:** `.com` is a completely unrelated TLD and has nothing to do with a `.de` domain.   
- **C:** The client starts at the root server (not `.de`), and never sends resolved information back to the root server.   
- **D:** Root DNS servers do not store IP addresses for individual domains or subdomains—they only point to TLD name servers (like `.de`, `.com`, `.org`).   

</details>


</details>

<details>
<summary>Q: DNS request path Let us assume a client with the following IP address 67.4.5.2 wants to resolve the following domain: coursework.uni-koblenz.de using the DNS. You can further assume the root name server has the IP address of 88.21.4.3 and the name-server for uni-koblenz.de has the IP address 205.30.7.5. Finally, the sub-domain is handled by a name server with the IP of 26.155.36.7. Based on this and your network topology, answer the following: How the DNS request &#34;travels&#34; around the network at each step of DNS lookup?</summary>

|                                              Path   <br> |                 Answer   <br> |
|:---------------------------------------------------------|:------------------------------|
|                       `67.4.5.2 - R1 - 88.21.4.3`   <br> |       **Look for TLD**   <br> |
|   `67.4.5.2 - R1 – 141.71.20.1 - R2 - 205.30.7.5`   <br> |    **Look for domain**   <br> |
|  `67.4.5.2 - R1 - 141.71.20.1 - R2 - 26.155.36.7`   <br> | **Look for subdomain**   <br> |
|     `67.4.5.2 - R1 – 141.0.0.0 - R2 - 205.30.7.5`   <br> |               **None**   <br> |
|      `67.4.5.2 - R1 – 26.0.0.0 - R3 - 205.30.7.5`   <br> |               **None**   <br> |
|  `67.4.5.2 - R2 - 141.71.20.1 - R3 - 26.155.36.7`   <br> |               **None**   <br> |

<details>
<summary>Explanation</summary>

The client (`67.4.5.2`) sits on network `67.0.0.0`, which is directly attached to **Router 1** (`eth0: 67.68.3.1`), so every request must pass through **R1** first:   
1. Look for TLD (**`67.4.5.2 - R1 - 88.21.4.3`):** The client queries the **root name server** (`88.21.4.3`) to find the `.de` TLD server. Since R1 is directly connected to `88.0.0.0` via `eth1`, it forwards the packet straight there.   
2. Look for domain (**`67.4.5.2 - R1 – 141.71.20.1 - R2 - 205.30.7.5`):** To resolve `uni-koblenz.de`, the client queries `205.30.7.5`. The packet goes from the client to **R1**, out R1's `eth2` (`141.71.20.1`) across `141.71.0.0` to **R2**, which is directly connected to `205.30.7.0`. (Note: Although R1's routing table technically lists R3 as the next hop for `205.30.7.0`, this is the only valid topological path to *`205.30.7.5` among the choices.)*   
3. Look for subdomain (**`67.4.5.2 - R1 - 141.71.20.1 - R2 - 26.155.36.7`):** To resolve `coursework.uni-koblenz.de`, the client queries `26.155.36.7`. R1 forwards it out `eth2` (`141.71.20.1`) to **R2**, which is directly connected to `26.0.0.0` via `eth2`.   
   
Why the last three are **`None`:**   
- **`... - 141.0.0.0 - ...`:** Wrong network ID—`141.71.0.0` is a Class B network, not `141.0.0.0`.   
- **`... - R1 – 26.0.0.0 - R3 - ...`:** `26.0.0.0` is a stub network attached only to R2, not between R1 and R3.   
- **`67.4.5.2 - R2 - ...`:** The client is on `67.0.0.0` (connected to R1, not R2), and R3 is not connected to `141.71.0.0` or `26.0.0.0`.   

</details>


</details>

### Foundations of the Web   
<details>
<summary>Q: Subnet masking A company has been assigned the following IP address block: 129.10.0.0/16.</summary>

1. Which class does this address belong to?   
2. What is the default subnet mask for this IP address block?   
3. The company decides to create 50 subnets. What will the new subnet mask be?   
4. How many usable host IP addresses are available in each subnet?   
5. The company assigns the third subnet from this division. What is the network address of the third subnet?   
6. What is the broadcast address of the third subnet?   
|          |                   <br>Question   <br> |            Answer   <br> |
|:---------|:--------------------------------------|:-------------------------|
| 1   <br> |                          Class   <br> |             **B**   <br> |
| 2   <br> |            Default subnet mask   <br> |   **255.255.0.0**   <br> |
| 3   <br> |                New subnet mask   <br> | **255.255.252.0**   <br> |
| 4   <br> |                    Usable host   <br> |          **1022**   <br> |
| 5   <br> |   Network address (3rd subnet)   <br> |    **129.10.8.0**   <br> |
| 6   <br> | Broadcast address (3rd subnet)   <br> | **129.10.11.255**   <br> |

<details>
<summary>Explanation</summary>

1. **Class:** The first octet is $129$, which falls in the Class B range ($128 - 191$).   
2. **Default subnet mask:** A Class B `/16` network has 16 network bits (`11111111.11111111.00000000.00000000`), which is `255.255.0.0`.   
3. **New subnet mask:** To create at least $50$ subnets, we borrow $n$ bits from the host portion such that $2^n \ge 50$:   
    - $2^5 = 32 < 50$ (not enough)   
    - $2^6 = 64 \ge 50$ → borrow $6$ bits.   
    - New prefix length: $16 + 6 = 22$ (`/22`).   
    - The 3rd octet becomes `11111100` in binary $= 128 + 64 + 32 + 16 + 8 + 4 = 252$, giving `255.255.252.0`.   
4. **Usable hosts per subnet:** Remaining host bits $h = 32 - 22 = 10$. Subtracting $2$ (network address and broadcast address):   
    - $2^{10} - 2 = 1024 - 2 = 1022$ usable hosts.   
5. **Network address of the 3rd subnet:** The block size (increment) in the 3rd octet is $256 - 252 = 4$:   
    - 1st subnet: `129.10.0.0` – `129.10.3.255`   
    - 2nd subnet: `129.10.4.0` – `129.10.7.255`   
    - 3rd subnet: `**129.10.8.0**` – `129.10.11.255`   
6. **Broadcast address of the 3rd subnet:** The last address before the 4th subnet (`129.10.12.0`) is `**129.10.11.255**`.   

</details>


</details>

<details>
<summary>Q: HTTP requests Implement the add_name_and_address(base_url, name, address) and get_address_by_name(base_url, name) client functions using requests to communicate with the given Python HTTP server, handling exceptions without modifying any other part of the code.</summary>

**Answer:**   
```
def add_name_and_address(base_url, name, address):
    try:
        payload = {"name": name, "address": address}
        response = requests.post(base_url, json=payload)
        if response.status_code == 200:
            print("Success:", response.json())
        else:
            print(f"Failed (Status {response.status_code}):", response.json())
    except requests.exceptions.RequestException as e:
        print(f"Request error while adding user data: {e}")
    except ValueError as e:
        print(f"Error parsing JSON response: {e}")


def get_address_by_name(base_url, name):
    try:
        params = {"name": name}
        response = requests.get(base_url, params=params)
        if response.status_code == 200:
            data = response.json()
            print(f"Found: {data['name']} -> {data['address']}")
        else:
            print(f"Failed (Status {response.status_code}):", response.json())
    except requests.exceptions.RequestException as e:
        print(f"Request error while retrieving address: {e}")
    except ValueError as e:
        print(f"Error parsing JSON response: {e}")

```

</details>

### Vector Modeling   
You are given the following documents   
- D1: `neural network learns patterns`   
- D2: `deep learning uses multiple network layers`   
- D3: `backpropagation updates network weights`   
   
Your task is to as vectors in the word vector space by answering the following questions   
<details>
<summary>Q: Base vectors number How many base vectors would be needed to model the documents of this corpus?</summary>

**Answer:** **12**   
<details>
<summary>Explanation</summary>

In the **Vector Space Model (VSM)**, each unique term (word) in the corpus vocabulary defines one orthogonal **base vector** (dimension) of the vector space. Since no stemming or stopword removal is specified, we count every distinct word across all three documents:   
|           |              Term   <br> | Appears in   <br> |
|:----------|:-------------------------|:------------------|
|  1   <br> |          `neural`   <br> |         D1   <br> |
|  2   <br> |         `network`   <br> | D1, D2, D3   <br> |
|  3   <br> |          `learns`   <br> |         D1   <br> |
|  4   <br> |        `patterns`   <br> |         D1   <br> |
|  5   <br> |            `deep`   <br> |         D2   <br> |
|  6   <br> |        `learning`   <br> |         D2   <br> |
|  7   <br> |            `uses`   <br> |         D2   <br> |
|  8   <br> |        `multiple`   <br> |         D2   <br> |
|  9   <br> |          `layers`   <br> |         D2   <br> |
| 10   <br> | `backpropagation`   <br> |         D3   <br> |
| 11   <br> |         `updates`   <br> |         D3   <br> |
| 12   <br> |         `weights`   <br> |         D3   <br> |

Total vocabulary size $\|V\| = 12$, so **12** base vectors are needed to model the corpus.   

</details>


</details>

<details>
<summary>Q: Base vectors What are the base vectors (unique words) for the documents? (Sort the words in ascending alphabetical order, and you might not need to use all the placeholders)</summary>

|             <br> |                   1   <br> |            2   <br> |           3   <br> |            4   <br> |           5   <br> |            6   <br> |           7   <br> |
|:-----------------|:---------------------------|:--------------------|:-------------------|:--------------------|:-------------------|:--------------------|:-------------------|
| **Row 1**   <br> | **backpropagation**   <br> |     **deep**   <br> |  **layers**   <br> | **learning**   <br> |  **learns**   <br> | **multiple**   <br> | **network**   <br> |
| **Row 2**   <br> |          **neural**   <br> | **patterns**   <br> | **updates**   <br> |     **uses**   <br> | **weights**   <br> |    *(blank)*   <br> |   *(blank)*   <br> |

<details>
<summary>Explanation</summary>

Taking all words from D1, D2, and D3, removing duplicates (`network` appears in all three documents), and sorting the remaining $\|V\| = 12$ unique terms in ascending alphabetical order fills 12 of the 14 placeholders left-to-right, leaving the last 2 blank.   
**Watch out for close alphabetical pairs:**   
- `learning` comes before `learns` (`i` < `s`)   
- `network` comes before `neural` (`t` < `u`)   
- `updates` comes before `uses` (`p` < `s`)   

</details>


</details>

<details>
<summary>Q: Documents as vectors Represent the documents as document vectors in the word vector space (the numbers should be separated by a single space, e.g., 1 0 1 1).</summary>

| Document   <br> |                        Vector   <br> |
|:----------------|:-------------------------------------|
|   **D1**   <br> | `**0 0 0 0 1 0 1 1 1 0 0 0**`   <br> |
|   **D2**   <br> | `**0 1 1 1 0 1 1 0 0 0 1 0**`   <br> |
|   **D3**   <br> | `**1 0 0 0 0 0 1 0 0 1 0 1**`   <br> |

<details>
<summary>Explanation</summary>

Each entry represents the term frequency (count) of the corresponding base vector in alphabetical order across the $\|V\| = 12$ dimensions:   
|   Term   <br> | `backpropagation`   <br> | `deep`   <br> | `layers`   <br> | `learning`   <br> | `learns`   <br> | `multiple`   <br> | `network`   <br> | `neural`   <br> | `patterns`   <br> | `updates`   <br> | `uses`   <br> | `weights`   <br> |
|:--------------|:-------------------------|:--------------|:----------------|:------------------|:----------------|:------------------|:-----------------|:----------------|:------------------|:-----------------|:--------------|:-----------------|
| **D1**   <br> |                 0   <br> |      0   <br> |        0   <br> |          0   <br> |    **1**   <br> |          0   <br> |     **1**   <br> |    **1**   <br> |      **1**   <br> |         0   <br> |      0   <br> |         0   <br> |
| **D2**   <br> |                 0   <br> |  **1**   <br> |    **1**   <br> |      **1**   <br> |        0   <br> |      **1**   <br> |     **1**   <br> |        0   <br> |          0   <br> |         0   <br> |  **1**   <br> |         0   <br> |
| **D3**   <br> |             **1**   <br> |      0   <br> |        0   <br> |          0   <br> |        0   <br> |          0   <br> |     **1**   <br> |        0   <br> |          0   <br> |     **1**   <br> |      0   <br> |     **1**   <br> |

- **D1** (`neural network learns patterns`): 4 ones → `0 0 0 0 1 0 1 1 1 0 0 0`   
- **D2** (`deep learning uses multiple network layers`): 6 ones → `0 1 1 1 0 1 1 0 0 0 1 0`   
- **D3** (`backpropagation updates network weights`): 4 ones → `1 0 0 0 0 0 1 0 0 1 0 1`   
   
(Note: The placeholder shows 13 *`x`s as a generic template, but the actual vector length is 12 to match the 12 unique base vectors.)*   

</details>


</details>

<details>
<summary>Q: Euclidean distance Calculate the Euclidean distance between each pair of documents (rounded to three decimal places).</summary>

|        Pair   <br> | Euclidean Distance   <br> |
|:-------------------|:--------------------------|
| **D1 & D2**   <br> |          **2.828**   <br> |
| **D2 & D3**   <br> |          **2.828**   <br> |
| **D1 & D3**   <br> |          **2.449**   <br> |

<details>
<summary>Explanation</summary>

The Euclidean distance between two document vectors $\vec{u}$ and $\vec{v}$ is:   
$d(\vec{u}, \vec{v}) = \sqrt{\sum\_{i=1}^{12} (u\_i - v\_i)^2}$   
Since every entry is binary ($0$ or $1$), $(u\_i - v\_i)^2$ equals $1$ whenever a word appears in only one of the two documents, and $0$ when it appears in both (or neither). All three documents share only the word `network`:   
- **D1 & D2:**   
    - Words only in D1: `learns`, `neural`, `patterns` ($3$)   
    - Words only in D2: `deep`, `layers`, `learning`, `multiple`, `uses` ($5$)   
    - $d(D1, D2) = \sqrt{3 + 5} = \sqrt{8} \approx 2.8284 \rightarrow \mathbf{2.828}$   
- **D2 & D3:**   
    - Words only in D2: `deep`, `layers`, `learning`, `multiple`, `uses` ($5$)   
    - Words only in D3: `backpropagation`, `updates`, `weights` ($3$)   
    - $d(D2, D3) = \sqrt{5 + 3} = \sqrt{8} \approx 2.8284 \rightarrow \mathbf{2.828}$   
- **D1 & D3:**   
    - Words only in D1: `learns`, `neural`, `patterns` ($3$)   
    - Words only in D3: `backpropagation`, `updates`, `weights` ($3$)   
    - $d(D1, D3) = \sqrt{3 + 3} = \sqrt{6} \approx 2.4495 \rightarrow \mathbf{2.449}$   

</details>


</details>

<details>
<summary>Q: Jaccard similarity Calculate Jaccard similarity for each pair of documents (rounded to three decimal places).</summary>

|        Pair   <br> | Jaccard Similarity   <br> |
|:-------------------|:--------------------------|
| **D1 & D2**   <br> |          **0.111**   <br> |
| **D2 & D3**   <br> |          **0.111**   <br> |
| **D1 & D3**   <br> |          **0.143**   <br> |

<details>
<summary>Explanation</summary>

The Jaccard similarity between two document sets $A$ and $B$ is:   
$J(A, B) = \frac{\|A \cap B\|}{\|A \cup B\|} = \frac{\|A \cap B\|}{\|A\| + \|B\| - \|A \cap B\|}$   
Here $\|D1\| = 4$, $\|D2\| = 6$, $\|D3\| = 4$, and every pair shares only the single word `network` ($\|A \cap B\| = 1$):   
- **D1 & D2:**   
    - $\|D1 \cap D2\| = 1$ (`network`)   
    - $\|D1 \cup D2\| = 4 + 6 - 1 = 9$   
    - $J(D1, D2) = \frac{1}{9} \approx 0.1111 \rightarrow \mathbf{0.111}$   
- **D2 & D3:**   
    - $\|D2 \cap D3\| = 1$ (`network`)   
    - $\|D2 \cup D3\| = 6 + 4 - 1 = 9$   
    - $J(D2, D3) = \frac{1}{9} \approx 0.1111 \rightarrow \mathbf{0.111}$   
- **D1 & D3:**   
    - $\|D1 \cap D3\| = 1$ (`network`)   
    - $\|D1 \cup D3\| = 4 + 4 - 1 = 7$   
    - $J(D1, D3) = \frac{1}{7} \approx 0.1429 \rightarrow \mathbf{0.143}$   

</details>


</details>

### Web as a Graph   
You are given a graph.   
![Graph_Matrix](files\graph_matrix.png)    
<details>
<summary>Q: Adjacency matrix You are given a directed graph with 4 nodes ($1, 2, 3, 4$). Create an adjacency matrix for it by filling the input fields with 0 or 1.</summary>

|     <br> |     1   <br> |     2   <br> |     3   <br> |     4   <br> |
|:---------|:-------------|:-------------|:-------------|:-------------|
| 1   <br> | **0**   <br> | **1**   <br> | **0**   <br> | **0**   <br> |
| 2   <br> | **0**   <br> | **0**   <br> | **1**   <br> | **1**   <br> |
| 3   <br> | **0**   <br> | **0**   <br> | **0**   <br> | **0**   <br> |
| 4   <br> | **0**   <br> | **1**   <br> | **1**   <br> | **1**   <br> |

<details>
<summary>Explanation</summary>

In an adjacency matrix $A$ for a directed graph, entry $A\_{i,j} = 1$ if there is a directed edge from node $i$ to node $j$ ($i \to j$), and $0$ otherwise:   
- **Row 1 (from node 1):** Only one outgoing edge: $1 \to 2$ → `0 1 0 0`   
- **Row 2 (from node 2):** Two outgoing edges: $2 \to 3$ and $2 \to 4$ → `0 0 1 1`   
- **Row 3 (from node 3):** No outgoing edges (sink node) → `0 0 0 0`   
- **Row 4 (from node 4):** Three outgoing edges: $4 \to 2$, $4 \to 3$, and a self-loop $4 \to 4$ → `0 1 1 1`   

</details>


</details>

<details>
<summary>Q: Type of graph You are given a graph. What kind of graph is it? (There might be multiple options.)</summary>

| Option   <br> |         Answer   <br> |
|:--------------|:----------------------|
|  **A**   <br> |   **Directed**   <br> |
|      B   <br> |     Undirected   <br> |
|      C   <br> |       Weighted   <br> |
|      D   <br> |      Bipartite   <br> |
|  **E**   <br> |    **Labeled**   <br> |
|  **F**   <br> | **Unweighted**   <br> |

<details>
<summary>Explanation</summary>

Based on the 4-node graph from the previous question:   
- **Directed (Correct):** Every edge has an arrowhead indicating a specific direction (e.g., $1 \to 2$, $2 \to 4$, $4 \to 2$).   
- **Labeled (Correct):** Each vertex is explicitly assigned a distinct label ($1, 2, 3, 4$).   
- **Unweighted (Correct):** None of the edges carry numerical weights or costs.   
   
**Why the other options are wrong:**   
- **Undirected:** Edges have arrows, so the relationship is not symmetric (e.g., $1 \to 2$ exists, but $2 \to 1$ does not).   
- **Weighted:** There are no weights/numbers assigned to the edges.   
- **Bipartite:** A bipartite graph cannot contain odd-length cycles; this graph has both a self-loop ($4 \to 4$, cycle length $1$) and a triangle among nodes $\{2, 3, 4\}$ (cycle length $3$).   

</details>


</details>

<details>
<summary>Q: Matrix power You are given the graph. What is the value of this equation $A^5(1,4)$ and what does this mean?</summary>

**Q:** Matrix power
You are given the graph. What is the value of this equation $A^5(1,4)$ and what does this mean?   
| Option   <br> |                                                    Answer   <br> |
|:--------------|:-----------------------------------------------------------------|
|      A   <br> |       There exists two paths of length 5 from node 1 to 4   <br> |
|      B   <br> |                                    Equation is equal to 2   <br> |
|  **C**   <br> | **There exists three paths of length 5 from node 1 to 4**   <br> |
|  **D**   <br> |                                **Equation is equal to 3**   <br> |
|      E   <br> |        There exists one path of length 5 from node 1 to 4   <br> |
|      F   <br> |                                    Equation is equal to 1   <br> |
|      G   <br> |                                    Equation is equal to 5   <br> |

<details>
<summary>Explanation</summary>

In graph theory, the $(i, j)$ entry of the $k$-th power of an adjacency matrix, $A^k(i, j)$, gives the **number of directed walks (paths) of length $k$** from node $i$ to node $j$.   
Using the adjacency matrix $A$ of the 4-node graph:   
- Row 1: $[0, 1, 0, 0]$ ($1 \to 2$)   
- Row 2: $[0, 0, 1, 1]$ ($2 \to 3, 4$)   
- Row 3: $[0, 0, 0, 0]$ (sink node)   
- Row 4: $[0, 1, 1, 1]$ ($4 \to 2, 3, 4$)   
   
Tracking Row 1 across powers of $A$ (starting from node 1):   
- $A^1(1, \cdot) = [0, 1, 0, 0]$   
- $A^2(1, \cdot) = [0, 0, 1, 1]$   
- $A^3(1, \cdot) = [0, 1, 1, 1]$   
- $A^4(1, \cdot) = [0, 1, 2, 2]$   
- $A^5(1, \cdot) = [0, 2, 3, \mathbf{3}]$   
   
Thus, **$A^5(1,4) = 3$**. The 3 paths of length 5 from node $1$ to node $4$ are:   
1. $1 \to 2 \to 4 \to 4 \to 4 \to 4$   
2. $1 \to 2 \to 4 \to 4 \to 2 \to 4$   
3. $1 \to 2 \to 4 \to 2 \to 4 \to 4$   

</details>


</details>

<details>
<summary>Q: Define Path Mathematically define the term path in a graph $G = (V, E)$</summary>

| Option   <br> |                                                                                                                                                        Answer   <br> |
|:--------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|      A   <br> |                                                             An ordered set $P = \{v\_1, v\_2, \dots, v\_n\}$ is a path of length $n$ in a graph $G = (V, E)$.   <br> |
|  **B**   <br> |                                                       **An ordered set $P = \{v\_1, v\_2, \dots, v\_n\}$ is a path on length $n - 1$ in graph $G = (V, E)$.**   <br> |
|      C   <br> |                                                                       A list $P = \{v\_1, v\_2, \dots, v\_n\}$ is a path on length $n$ in graph $G = (V, E)$.   <br> |
|      D   <br> | An ordered set $P = \{e\_1, e\_2, \dots, e\_n\}$ of edges such that each edge connected to the same vertex is a path on length $n - 1$ in graph $G = (V, E)$.   <br> |

<details>
<summary>Explanation</summary>

The **length** of a path is defined as the **number of edges** it traverses, not the number of vertices.   
- A path consisting of $n$ vertices $v\_1, v\_2, \dots, v\_n$ (where each consecutive pair $(v\_i, v\_{i+1}) \in E$) contains exactly **$n - 1$ edges**: $(v\_1, v\_2), (v\_2, v\_3), \dots, (v\_{n-1}, v\_n)$.   
- Therefore, **B** is correct.   
   
**Why the other options are wrong:**   
- **A & C:** Both incorrectly state that a path of $n$ vertices has length $n$ instead of $n - 1$.   
- **D:** A sequence of $n$ edges would have length $n$ (not $n - 1$), and edges in a path connect *consecutive* vertices rather than all being connected to the same vertex.   

</details>


</details>

<details>
<summary>Q: Graph diameter You are given an undirected graph with 6 nodes ($1, 2, 3, 4, 5, 6$). Calculate the Diameter and Radius for this graph.</summary>

![Graph_Matrix_1](files\graph_matrix_1.png)    
|       Metric   <br> | Answer   <br> |
|:--------------------|:--------------|
| **Diameter**   <br> |  **3**   <br> |
|   **Radius**   <br> |  **2**   <br> |

<details>
<summary>Explanation</summary>

The **eccentricity** $\epsilon(v)$ of a vertex $v$ is the greatest shortest-path distance from $v$ to any other vertex in the graph.   
- **Diameter** $= \max\_{v \in V} \epsilon(v)$   
- **Radius** $= \min\_{v \in V} \epsilon(v)$   
   
Computing the shortest-path distances from each node (edges: $\{4,3\}, \{3,5\}, \{3,1\}, \{5,1\}, \{5,6\}, \{5,2\}, \{1,6\}, \{6,2\}$):   
| Node $v$   <br> |                               Distances to other nodes   <br> | Eccentricity $\epsilon(v)$   <br> |
|:----------------|:--------------------------------------------------------------|:----------------------------------|
|    **1**   <br> | $d(1,3)=1,\ d(1,5)=1,\ d(1,6)=1,\ d(1,4)=2,\ d(1,2)=2$   <br> |                      **2**   <br> |
|    **2**   <br> | $d(2,5)=1,\ d(2,6)=1,\ d(2,3)=2,\ d(2,1)=2,\ d(2,4)=3$   <br> |                      **3**   <br> |
|    **3**   <br> | $d(3,4)=1,\ d(3,5)=1,\ d(3,1)=1,\ d(3,6)=2,\ d(3,2)=2$   <br> |                      **2**   <br> |
|    **4**   <br> | $d(4,3)=1,\ d(4,5)=2,\ d(4,1)=2,\ d(4,6)=3,\ d(4,2)=3$   <br> |                      **3**   <br> |
|    **5**   <br> | $d(5,3)=1,\ d(5,1)=1,\ d(5,6)=1,\ d(5,2)=1,\ d(5,4)=2$   <br> |                      **2**   <br> |
|    **6**   <br> | $d(6,5)=1,\ d(6,1)=1,\ d(6,2)=1,\ d(6,3)=2,\ d(6,4)=3$   <br> |                      **3**   <br> |

- **Diameter:** $\max(2, 3, 2, 3, 2, 3) = \mathbf{3}$ (e.g., shortest path $4 \to 3 \to 5 \to 2$ or $4 \to 3 \to 5 \to 6$)   
- **Radius:** $\min(2, 3, 2, 3, 2, 3) = \mathbf{2}$ (center nodes: $1, 3, 5$)   

</details>


</details>

<details>
<summary>Q: Degree distribution You are given a 6-node undirected graph ($1, 2, 3, 4, 5, 6$). Choose the right degree distribution.</summary>

![Graph_Matrix_1](files\graph_matrix_1.png)    
![degree](files\degree.png)    
| Option   <br> |   Distribution (Degree: Count)   <br> |
|:--------------|:--------------------------------------|
|      A   <br> | `1: 1`, `2: 1`, `3: 2`, `4: 1`   <br> |
|      B   <br> |         `1: 2`, `2: 0`, `3: 4`   <br> |
|  **C**   <br> | `1: 1`, `2: 1`, `3: 3`, `4: 1`   <br> |
|      D   <br> |         `1: 2`, `2: 1`, `3: 3`   <br> |

<details>
<summary>Explanation</summary>

Counting the degree (number of incident edges) for each of the 6 nodes in the graph:   
|  Node   <br> |        Neighbors   <br> | Degree   <br> |
|:-------------|:------------------------|:--------------|
| **4**   <br> |          $\{3\}$   <br> |    $1$   <br> |
| **2**   <br> |       $\{5, 6\}$   <br> |    $2$   <br> |
| **1**   <br> |    $\{3, 5, 6\}$   <br> |    $3$   <br> |
| **3**   <br> |    $\{4, 5, 1\}$   <br> |    $3$   <br> |
| **6**   <br> |    $\{5, 1, 2\}$   <br> |    $3$   <br> |
| **5**   <br> | $\{3, 1, 2, 6\}$   <br> |    $4$   <br> |

Grouping by degree gives the frequency distribution:   
- **Degree 1:** $1$ node (node $4$)   
- **Degree 2:** $1$ node (node $2$)   
- **Degree 3:** $3$ nodes (nodes $1, 3, 6$)   
- **Degree 4:** $1$ node (node $5$)   
   
This matches **Option C** (total nodes $= 1 + 1 + 3 + 1 = 6$).   

</details>


</details>

