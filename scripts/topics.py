"""Source of truth for the article list. Run: python scripts/topics.py"""
import json, re
# line format: title | level 1-3 | search keywords. "# Name" starts a subtopic.
T = {
"networking": ("Networking", "#2F6FED", """
# Models and addressing
OSI and TCP/IP models|1|layers architecture encapsulation protocol stack
IPv4, IPv6 and subnetting|2|ip address cidr subnet mask network
MAC, ARP and DHCP|1|hardware address router wifi lease local network
NAT: many devices, one address|2|router public private ip port forwarding
Routing: static, OSPF and BGP|3|router path internet outage autonomous system
# Protocols
The TCP three way handshake|1|syn ack connection reliable
TCP flow and congestion control|3|window slow start lag bandwidth
TCP vs UDP|1|video call gaming streaming packet loss
DNS resolution|1|domain name server lookup website address resolve
HTTP and HTTPS|1|web request status code 404 500 browser cookies session login token auth
WebSockets|2|real time chat live push whatsapp
SSH, SMTP and FTP|2|remote login email mail file transfer
# Security and infrastructure
Firewalls and VPNs|2|security block tunnel privacy
TLS certificates and encryption|2|ssl https secure padlock symmetric asymmetric public key
CDNs|2|content delivery network edge cache netflix video speed
# The web in practice
Ports and sockets|1|port number 80 443 connection address in use localhost
HTTP/2, HTTP/3 and QUIC|2|multiplexing head of line blocking faster web udp
HTTP caching|2|cache control etag expires browser stale 304
Cookies, sessions and tokens|1|login auth jwt stay signed in httponly
CORS and the same-origin policy|2|blocked by cors preflight browser error cross origin
# APIs
REST API design|1|endpoint resource status code verbs pagination
gRPC and protocol buffers|2|rpc microservices binary protobuf streaming
GraphQL|2|query language over fetching schema resolver api
Polling, server-sent events and webhooks|2|real time updates callback long polling notifications
OAuth and OpenID Connect|3|sign in with google authorization code scope access token
"""),
"dbms": ("Databases", "#0E9A6C", """
# Data modelling
ER diagrams and the relational model|1|entity relationship table schema design
Primary, foreign and candidate keys|1|constraint unique relation id
Normalisation up to BCNF|2|1nf 2nf 3nf redundancy denormalisation design
# SQL
DDL, DML, DCL and TCL|1|sql commands create insert grant commit
Joins: inner, outer, cross, self|1|sql query merge tables combine
Subqueries and CTEs|2|with clause nested query sql
Window functions|2|rank partition running total aggregate sql
# Transactions
ACID properties|1|transaction atomic consistent durable bank transfer
Isolation levels and read anomalies|3|dirty non repeatable phantom serializable
Locks and MVCC|3|concurrency shared exclusive postgres double booking
# Indexing and scaling
B-tree and hash indexes|2|slow query fast search lookup performance index
Reading a query plan|2|explain analyze optimise slow query
Replication and sharding|3|copy replica partition split scale leader
The CAP theorem|3|consistency availability partition distributed
SQL vs NoSQL|2|mongodb document key value columnar graph choose database
# SQL in practice
Filtering and aggregation|1|where group by having count sum sql
SQL injection|1|security hacking prepared statements parameterised query input
# Performance and operations
Composite and covering indexes|2|multi column index only scan slow query leftmost prefix
Join algorithms and the optimiser|3|hash join merge join nested loop planner statistics
Write-ahead logging and recovery|3|wal crash durability checkpoint redo
LSM trees|3|log structured merge memtable sstable compaction write heavy cassandra
Connection pooling|2|too many connections pgbouncer serverless
Schema changes without downtime|3|migration alter table backfill expand contract
# Beyond one relational database
Redis and key-value stores|1|cache in memory ttl session fast
OLTP vs OLAP|2|data warehouse analytics columnar reporting etl
"""),
"os": ("Operating systems", "#7A4CC2", """
# Kernel and processes
Kernel mode, user mode and system calls|1|privilege syscall linux
Process lifecycle and the PCB|1|states fork program running
Context switching|2|pcb overhead multitasking
Threads: user vs kernel|2|concurrency parallel lightweight
CPU scheduling|2|fcfs sjf round robin priority
# Synchronisation
Race conditions and critical sections|2|concurrency shared data bug
Mutexes, semaphores and monitors|2|lock synchronisation wait signal
Deadlocks|2|stuck waiting banker algorithm prevention
# Memory
Logical and physical addresses|1|mmu translation memory
Paging and the TLB|3|page table frames lookup segmentation
Virtual memory and demand paging|2|swap ram page fault more memory than ram running out full oom
Page replacement: FIFO and LRU|2|eviction optimal cache algorithm
# Files and I/O
File systems and inodes|2|directory disk storage ext4
Disk scheduling|2|scan sstf fcfs seek head
Caching, buffering and I/O|2|page cache device interrupt speed
# Programs talking to the system
Interrupts|1|keyboard timer hardware handler polling
Inter-process communication|2|ipc pipes shared memory message queue sockets
Fork, exec and zombie processes|2|child parent wait orphan create process
File descriptors and redirection|1|stdin stdout stderr pipe shell too many open files
# Memory and concurrency in code
Stack vs heap|1|memory allocation stack overflow leak malloc
Garbage collection|2|gc pause memory java python reference counting
Event loops and non-blocking I/O|2|async await epoll node concurrency select
# Servers
Virtual machines and hypervisors|1|vm virtualisation cloud guest host
Containers, namespaces and cgroups|2|docker kubernetes isolation image
Debugging a slow Linux server|3|top load average high cpu memory disk troubleshooting
"""),
"ecommerce": ("E-commerce and payments", "#D6336C", """
# Business models
B2B, B2C, C2C and D2C|1|business model amazon seller brand
Marketplaces, subscriptions and dropshipping|1|flipkart netflix commission revenue omnichannel
# Store architecture
Product catalogues|1|product data variants sku
Shopping cart state|1|session add to cart guest login
Inventory syncing and overselling|2|stock last item seat reservation warehouse
Product search and filters|2|facet ranking elasticsearch find
Order management systems|2|oms order status fulfilment
Flash sales and Tatkal|3|irctc spike traffic queue big billion day crash
# Payments and security
Gateways vs processors|1|razorpay stripe bank acquirer upi card
Idempotency in payments|2|double charge twice retry duplicate payment safe
PCI DSS and tokenisation|2|card data security compliance token
Fraud and chargebacks|2|scam dispute refund risk
Digital wallets and UPI|1|gpay phonepe paytm apple pay qr money
# Growth and law
Conversion funnels, SEO and SEM|1|marketing google ranking ads analytics
Privacy and consumer law|2|gdpr dpdp data protection consent
# Money movement
Authorise, capture and settle|1|payment flow card hold settlement deducted
Payment webhooks and reconciliation|2|callback money deducted order failed mismatch
Refunds and returns|1|money back reversal return policy
Double-entry ledgers|3|accounting debit credit balance wallet bookkeeping
Recurring payments and autopay|2|subscription mandate emandate auto debit rbi
OTP and 3-D Secure|2|two factor authentication verify card otp bank
# Running a business online
GST and e-invoices|2|tax invoice india hsn irn
Seller onboarding and KYC|2|verification merchant know your customer aml fraud
Marketplace payouts|3|split payment commission vendor settlement route
A/B testing|2|experiment conversion variant significance
"""),
"sd": ("System design", "#E07B00", """
# Low level: principles
The four pillars of OOP|1|encapsulation abstraction inheritance polymorphism class object lld
Composition over inheritance|2|reuse design has a is a lld
SOLID principles|2|clean code single responsibility open closed lld
# Low level: patterns and concurrency
Singleton|1|one instance creational pattern lld
Factory and Abstract Factory|2|create object creational pattern lld
Adapter, Decorator and Proxy|2|wrapper structural pattern lld
Strategy and Observer|2|behavioural event subscribe swap algorithm lld
Command and state machines|2|undo states transitions order status lld
Producer consumer and thread safety|3|queue lock concurrent collection lld
# Low level: practice problems
Design a parking lot|2|interview elevator machine coding lld
Design a rate limiter|3|token bucket throttle 429 too many requests lld
Design an LRU cache|3|hashmap linked list eviction interview lld
Design an elevator system|2|lift controller state machine interview lld
Design a notification system|2|pub sub publish subscribe email sms push lld
Design a ticket booking system|3|bookmyshow movie seat library reservation lld
# High level: requirements
Functional vs non functional requirements|1|interview scope system design hld
Latency, throughput and the nines|1|availability uptime performance slow hld
Back of the envelope estimation|2|qps storage bandwidth capacity hld
# High level: traffic
Scaling up vs scaling out|1|scale scalability more servers handle users stateless hld
Load balancers and reverse proxies|2|nginx l4 l7 traffic distribute crash hld
# High level: data and async
Consistent hashing|3|ring distribute keys nodes shard hld
Caching strategies|2|redis cache aside write through write back eviction invalidation hld
Message queues and Kafka|2|async broker event consumer backpressure stream hld
# High level: reliability
Retries, circuit breakers and bulkheads|3|failure resilience timeout idempotent hld
Strong vs eventual consistency|2|cap theorem replica stale read quorum hld
# High level: case studies
Design a URL shortener|2|bitly tinyurl interview hld
Design a chat app|3|whatsapp messaging websocket hld
Design video streaming and a news feed|3|youtube netflix instagram feed recommendation suggest reels hld
Design a checkout and payment flow|3|order cart payment gateway upi hld
Design an LLM chat service|3|chatgpt rag ai inference streaming tokens gpu hld
"""),
"ml": ("Machine learning", "#00899B", """
# Fundamentals
Types of machine learning|1|supervised unsupervised reinforcement self supervised
Train, validation and test splits|1|dataset leakage cross validation
Overfitting and the bias variance tradeoff|1|underfitting generalise memorise
Regularisation: L1, L2 and dropout|2|lasso ridge overfitting
# Algorithms
Linear and logistic regression|1|predict line classification
Decision trees and random forests|2|ensemble split
Gradient boosting and XGBoost|3|lightgbm catboost boosted trees
SVM, k-NN and Naive Bayes|2|classifier kernel neighbours spam
Clustering: k-means and DBSCAN|2|unsupervised group segment hierarchical
PCA, t-SNE and UMAP|3|dimensionality reduction visualise features
# Data and evaluation
Cleaning data and handling outliers|1|missing values imputation preprocessing
Scaling, encoding and class imbalance|2|one hot smote normalisation standardisation features
Precision, recall and F1|1|accuracy metrics confusion matrix roc auc
Gradient descent and Adam|2|optimiser loss learning rate sgd
Reinforcement learning and Q-learning|3|reward agent policy state
# Maths you actually use
Probability and Bayes theorem|1|conditional probability base rate prior spam test
Vectors and matrices for ML|1|linear algebra dot product matrix multiplication
Loss functions|2|mean squared error cross entropy objective
# Building better models
Feature engineering|1|features input columns date transform
Hyperparameter tuning|2|grid search random search bayesian optimisation
ROC, AUC and thresholds|2|classification curve false positive cutoff
Bagging and stacking|2|ensemble combine models variance
# Common applications
Time series forecasting|2|predict future sales trend seasonality
Recommender systems|2|recommendations collaborative filtering netflix suggest
Anomaly detection|2|outlier fraud unusual isolation forest monitoring
"""),
"genai": ("Deep learning and GenAI", "#8E44AD", """
# Neural networks
Perceptrons and activation functions|1|neuron relu sigmoid softmax mlp
Backpropagation|2|forward pass gradient training weights vanishing
CNNs|2|convolution image vision resnet pooling
RNNs, LSTMs and diffusion|3|sequence gru image generation gan autoencoder
# Transformers
Tokenisation and BPE|1|tokens subword wordpiece chatgpt words
Embeddings and similarity|2|vector cosine meaning semantic search
Self attention and QKV|3|transformer multi head query key value
Context windows, KV cache and MoE|3|llm memory long prompt mixture of experts
# Training and tuning
Pretraining, fine tuning and RLHF|2|sft dpo alignment chatgpt
LoRA and quantisation|3|qlora peft compression small model int8
# Building with AI
Prompt engineering|1|few shot chain of thought temperature top p
RAG|2|retrieval augmented generation vector database chunking rerank chatbot documents
AI agents and MCP|2|tool calling function planning memory model context protocol
Hallucinations and prompt injection|2|safety jailbreak guardrails wrong made up
MLOps and serving models|3|vllm deployment drift monitoring inference batching gpu graphics card docker
# Inside the models
The transformer end to end|2|architecture encoder decoder attention block
Decoding and sampling|1|temperature top k top p greedy random output
Reasoning models|2|thinking chain of thought reasoning effort o1
# Building reliable AI apps
Vector databases|2|ann hnsw similarity search embeddings pgvector
Chunking and reranking|2|rag retrieval split documents cross encoder
Context engineering|2|context window agents memory compaction tools
Prompt caching|2|cost latency reuse prefix cache
Evaluating LLM apps|3|evals testing judge accuracy regression
# Using AI at work
AI coding assistants|1|copilot claude code agent ide review
Open models and licences|1|open weights apache mit llama licence hugging face
"""),
"robotics": ("Robotics", "#A8432E", """
# Geometry and motion
Coordinate frames and transforms|1|rotation matrix euler angles quaternion se3 pose homogeneous
Forward and inverse kinematics|2|fk ik end effector joint angle denavit hartenberg robot arm
Robot dynamics|3|torque force lagrangian newton euler inertia coriolis equations of motion
# Hardware and sensing
Motors, gears and drivers|1|dc bldc stepper servo actuator gearbox harmonic planetary
Robot sensors|1|imu encoder lidar ultrasonic depth camera rgbd perception
Sensor fusion and Kalman filters|3|state estimation ekf particle filter noise localisation
# Control and navigation
PID control|1|feedback loop proportional integral derivative tuning overshoot
Motion planning|2|path finding a star dijkstra rrt prm spline trajectory
SLAM|3|simultaneous localisation mapping lidar visual orb loop closure
Wheeled robots and odometry|2|differential drive ackermann mecanum omnidirectional drift
# Software and learning
ROS 2 architecture|2|robot operating system nodes topics services actions tf2 dds
Robot vision and point clouds|3|object detection visual servoing calibration pcl voxel icp
Simulation and digital twins|1|gazebo isaac sim mujoco physics engine testing
Embedded and real-time systems|2|microcontroller rtos can bus uart spi i2c ethercat raspberry pi arduino
Robot learning and embodied AI|3|reinforcement sim to real imitation vla manipulation locomotion
# Navigation and manipulation
Occupancy grids and costmaps|2|map grid obstacle inflation navigation
Navigation with Nav2|2|nav2 autonomous navigation ros planner controller
Arm planning with MoveIt|2|moveit manipulation pick place motion planning arm
Behaviour trees|2|task logic state machine decision making
Jacobians and singularities|3|velocity kinematics joint speed matrix
# Robots in the real world
Launch files and recordings|1|ros2 launch bag parameters replay
Quality of service in ROS 2|3|qos reliability durability history dds
Robot safety|1|standard iso 10218 emergency stop cobot risk
Drone flight control|2|px4 quadcopter uav autopilot attitude
Robot fleets|3|multi robot rmf traffic coordination warehouse
"""),
}
# Business mode (Mind Your Business). Company profiles carry "Global giants" or "Indian giants" as their subtopic.
B = {
"money": ("Money basics", "#B08900", """
# Shares and indices
What a share is|1|stock equity ownership company listed shareholder dividend
Sensex, Nifty and market cap|1|index bse nse sensex nifty 50 market capitalisation large mid small cap
IPOs: how a company goes public|1|ipo initial public offering listing price band subscription allotment drhp
# How the market works
NSE, BSE, SEBI and how a trade happens|1|exchange broker demat depository nsdl cdsl settlement regulator order
# Reading the numbers
Reading a profit and loss statement|1|revenue sales expenses operating profit net profit margin income statement
P/E, EPS and other ratios|1|price earnings eps valuation roe debt equity ratio
Dividends, bonus, splits and buybacks|1|dividend bonus shares stock split buyback record date payout
# Ways to invest
Mutual funds, SIPs and index funds|1|mutual fund sip nav amc index fund etf expense ratio
F&O, scams and why most traders lose|1|futures options derivatives leverage tips finfluencer fraud lot expiry
# Business structures
Holding companies and group structures|1|holding subsidiary promoter conglomerate group cross holding
"""),
"finfra": ("Finance infrastructure", "#1F7A8C", """
# Global giants
Visa|1|card payments network interchange bank merchant swipe mastercard
Mastercard|1|card payments network issuer acquirer interchange debit credit
MSCI|2|index provider msci world emerging markets license fees benchmark
Moody's|2|credit rating agency bond rating default sp fitch issuer
# Indian giants
NPCI and UPI|1|upi payments rupay national payments corporation bank transfer qr fastag
"""),
"software": ("Software and internet", "#5B5BD6", """
# Global giants
Microsoft|1|windows office azure cloud software subscription linkedin github openai
Apple|1|iphone mac ipad app store services ecosystem hardware cupertino
Alphabet|1|google search youtube android advertising cloud waymo
Amazon|1|ecommerce marketplace aws cloud prime advertising logistics
# Indian giants
Infosys|1|it services bengaluru outsourcing clients exports software consulting
"""),
"chips": ("Chips and hardware", "#0B7285", """
# Global giants
TSMC|2|chip foundry semiconductor taiwan fabrication apple nvidia fab
Nvidia|2|gpu graphics ai data center cuda chips fabless
ASML|2|lithography euv machines netherlands chip equipment semiconductor
"""),
"banks": ("Banks, insurers and big owners", "#2B8A3E", """
# Global giants
BlackRock|2|asset manager etf ishares aum aladdin fund investor
Vanguard|2|index fund bogle low cost investor owned fund manager
# Indian giants
LIC|1|life insurance corporation insurer investor policy premium government
SBI|1|state bank of india public sector bank branches loans deposits
HDFC Bank|1|private bank merger hdfc loans deposits retail banking
"""),
"groups": ("Business groups", "#9C36B5", """
# Indian giants
Tata Sons|1|tata group holding company trust conglomerate steel salt cars
Reliance Industries|2|reliance jio retail refinery oil to chemicals ambani telecom
"""),
"defence": ("Defence and aerospace", "#B5651D", """
# Global giants
Lockheed Martin|2|defence f-35 missiles space government contractor
Boeing|2|aircraft jets commercial defence space seattle backlog
Airbus|2|aircraft a320 europe toulouse commercial defence helicopters
"""),
"auto": ("Automotive", "#C2410C", """
# Global giants
Toyota|1|cars hybrid lean production system japan manufacturing
Tesla|2|electric vehicles ev battery charging software energy
# Indian giants
Maruti Suzuki|1|cars suzuki gurugram small car market share dealers
"""),
"energy": ("Energy and materials", "#7C5E10", """
# Global giants
Saudi Aramco|2|oil crude exports saudi arabia energy dividend government
"""),
"consumer": ("Consumer and retail", "#A8285F", """
# Global giants
Walmart|1|retail stores everyday low prices supply chain flipkart
Costco|1|membership warehouse retail kirkland bulk low prices
"""),
"logistics": ("Logistics and shipping", "#3B5BA5", """
# Global giants
Maersk|2|shipping containers ports freight logistics denmark
"""),
}
slug = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
tracks, topics = [], []
for key, (name, color, block) in {**T, **B}.items():
    tracks.append({"id": key, "name": name, "color": color, "mode": "biz" if key in B else "tech"}); sub = None; n = 0
    for line in block.strip().split('\n'):
        if line.startswith('# '): sub = line[2:]; continue
        title, level, kw = line.split('|'); n += 1
        topics.append({"track": key, "sub": sub, "order": n, "title": title, "slug": slug(title), "level": int(level), "keywords": kw})
data = {"tracks": tracks, "topics": topics}
json.dump(data, open('content/topics.json', 'w', encoding='utf-8'), indent=1)
open('design/topics.js', 'w', encoding='utf-8').write('window.LEX=' + json.dumps(data) + ';\n')
print(len(topics), {t["id"]: sum(x["track"] == t["id"] for x in topics) for t in tracks})
