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
"""),
}
slug = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
tracks, topics = [], []
for key, (name, color, block) in T.items():
    tracks.append({"id": key, "name": name, "color": color}); sub = None; n = 0
    for line in block.strip().split('\n'):
        if line.startswith('# '): sub = line[2:]; continue
        title, level, kw = line.split('|'); n += 1
        topics.append({"track": key, "sub": sub, "order": n, "title": title, "slug": slug(title), "level": int(level), "keywords": kw})
data = {"tracks": tracks, "topics": topics}
json.dump(data, open('content/topics.json', 'w', encoding='utf-8'), indent=1)
open('design/topics.js', 'w', encoding='utf-8').write('window.LEX=' + json.dumps(data) + ';\n')
print(len(topics), {t["id"]: sum(x["track"] == t["id"] for x in topics) for t in tracks})
