export const quizData = {
  "categories": [
    {
      "id": "az-900",
      "name": "Microsoft Azure Fundamentals (AZ-900)"
    },
    {
      "id": "az-104",
      "name": "Microsoft Azure Administrator (AZ-104)"
    },
    {
      "id": "az-204",
      "name": "Developing Solutions for Microsoft Azure (AZ-204)"
    },
    {
      "id": "az-305",
      "name": "Azure Solutions Architect Expert (AZ-305)"
    },
    {
      "id": "az-400",
      "name": "Designing and Implementing Microsoft DevOps Solutions (AZ-400)"
    },
    {
      "id": "az-500",
      "name": "Microsoft Azure Security Technologies (AZ-500)"
    },
    {
      "id": "sc-900",
      "name": "Microsoft Security, Compliance, and Identity Fundamentals (SC-900)"
    },
    {
      "id": "ai-900",
      "name": "Microsoft Azure AI Fundamentals (AI-900)"
    },
    {
      "id": "dp-900",
      "name": "Microsoft Azure Data Fundamentals (DP-900)"
    },
    {
      "id": "aws-clf",
      "name": "AWS Cloud Practitioner (CLF-C02)"
    },
    {
      "id": "aws-saa",
      "name": "AWS Solutions Architect Associate (SAA-C03)"
    },
    {
      "id": "aws-dva",
      "name": "AWS Certified Developer - Associate (DVA-C02)"
    },
    {
      "id": "aws-soa",
      "name": "AWS Certified SysOps Administrator - Associate (SOA-C02)"
    },
    {
      "id": "aws-sap",
      "name": "AWS Certified Solutions Architect - Professional (SAP-C02)"
    },
    {
      "id": "aws-dop",
      "name": "AWS Certified DevOps Engineer - Professional (DOP-C02)"
    }
  ],
  "difficulties": [
    "Easy",
    "Medium",
    "Hard"
  ],
  "questions": [
    {
      "id": 1,
      "category": "az-900",
      "difficulty": "Easy",
      "question": "Which of the following is a key benefit of cloud computing related to capital expenditure?",
      "options": [
        "Increased CapEx (Capital Expenditure)",
        "Reduced OpEx (Operational Expenditure)",
        "Elimination of CapEx and conversion to OpEx",
        "Greater control over physical hardware"
      ],
      "correctAnswer": "Elimination of CapEx and conversion to OpEx"
    },
    {
      "id": 2,
      "category": "az-900",
      "difficulty": "Easy",
      "question": "Which cloud deployment model involves a cloud provider managing all the underlying hardware, operating systems, and network infrastructure?",
      "options": [
        "Private cloud",
        "Public cloud",
        "Hybrid cloud",
        "On-premises"
      ],
      "correctAnswer": "Public cloud"
    },
    {
      "id": 3,
      "category": "az-900",
      "difficulty": "Easy",
      "question": "What is the primary purpose of Azure Virtual Machines (VMs)?",
      "options": [
        "To store unstructured data files",
        "To run operating systems and applications as if they were on your own servers",
        "To manage identity and access to Azure resources",
        "To provide serverless compute capabilities"
      ],
      "correctAnswer": "To run operating systems and applications as if they were on your own servers"
    },
    {
      "id": 4,
      "category": "az-900",
      "difficulty": "Easy",
      "question": "Which Azure storage service is designed for storing massive amounts of unstructured data, such as images, videos, and documents?",
      "options": [
        "Azure Files",
        "Azure Table Storage",
        "Azure Blob Storage",
        "Azure Disk Storage"
      ],
      "correctAnswer": "Azure Blob Storage"
    },
    {
      "id": 5,
      "category": "az-900",
      "difficulty": "Easy",
      "question": "What is an Azure Virtual Network (VNet) primarily used for?",
      "options": [
        "Storing backups of virtual machines",
        "Providing a logical isolation for Azure resources from the internet and other VNets",
        "Monitoring the health of Azure services",
        "Managing database connections securely"
      ],
      "correctAnswer": "Providing a logical isolation for Azure resources from the internet and other VNets"
    },
    {
      "id": 6,
      "category": "az-900",
      "difficulty": "Easy",
      "question": "Which Azure service is used for centralized identity and access management for cloud applications and services?",
      "options": [
        "Azure Cost Management",
        "Azure Monitor",
        "Azure Active Directory",
        "Azure Advisor"
      ],
      "correctAnswer": "Azure Active Directory"
    },
    {
      "id": 7,
      "category": "az-900",
      "difficulty": "Easy",
      "question": "Which Azure service helps you enforce organizational standards and assess compliance at scale for your Azure resources?",
      "options": [
        "Azure Sentinel",
        "Azure Security Center",
        "Azure Policy",
        "Azure Service Health"
      ],
      "correctAnswer": "Azure Policy"
    },
    {
      "id": 8,
      "category": "az-900",
      "difficulty": "Easy",
      "question": "Which tool in Azure helps you estimate the cost savings of migrating your on-premises workloads to Azure?",
      "options": [
        "Azure Pricing Calculator",
        "Azure TCO Calculator",
        "Azure Cost Management",
        "Azure Advisor"
      ],
      "correctAnswer": "Azure TCO Calculator"
    },
    {
      "id": 9,
      "category": "az-900",
      "difficulty": "Medium",
      "question": "Which cloud service model provides the most control over the underlying operating system and application runtime, requiring the user to manage them?",
      "options": [
        "Software as a Service (SaaS)",
        "Platform as a Service (PaaS)",
        "Infrastructure as a Service (IaaS)",
        "Function as a Service (FaaS)"
      ],
      "correctAnswer": "Infrastructure as a Service (IaaS)"
    },
    {
      "id": 10,
      "category": "az-900",
      "difficulty": "Medium",
      "question": "Which Azure database service is a fully managed, relational database service that is compatible with PostgreSQL, MySQL, and MariaDB?",
      "options": [
        "Azure Cosmos DB",
        "Azure SQL Database",
        "Azure Database for MySQL",
        "Azure Cache for Redis"
      ],
      "correctAnswer": "Azure Database for MySQL"
    },
    {
      "id": 11,
      "category": "az-900",
      "difficulty": "Medium",
      "question": "Which Azure compute service allows you to run event-driven code without provisioning or managing any infrastructure?",
      "options": [
        "Azure Virtual Machines",
        "Azure Container Instances",
        "Azure App Service",
        "Azure Functions"
      ],
      "correctAnswer": "Azure Functions"
    },
    {
      "id": 12,
      "category": "az-900",
      "difficulty": "Medium",
      "question": "Which Azure networking component allows you to filter network traffic to and from Azure resources in a Virtual Network at the subnet level?",
      "options": [
        "Azure Firewall",
        "Network Security Group (NSG)",
        "Azure DDoS Protection",
        "Azure Load Balancer"
      ],
      "correctAnswer": "Network Security Group (NSG)"
    },
    {
      "id": 13,
      "category": "az-900",
      "difficulty": "Medium",
      "question": "Which Azure service provides a unified security management and threat protection across your hybrid cloud workloads?",
      "options": [
        "Azure Information Protection",
        "Azure AD Identity Protection",
        "Azure Security Center (now Microsoft Defender for Cloud)",
        "Azure Key Vault"
      ],
      "correctAnswer": "Azure Security Center (now Microsoft Defender for Cloud)"
    },
    {
      "id": 14,
      "category": "az-900",
      "difficulty": "Medium",
      "question": "What is the primary purpose of an Azure Resource Group?",
      "options": [
        "To specify the geographical location of resources",
        "To contain related resources for an Azure solution as a logical grouping",
        "To assign billing quotas to individual resources",
        "To enforce security policies for network traffic"
      ],
      "correctAnswer": "To contain related resources for an Azure solution as a logical grouping"
    },
    {
      "id": 15,
      "category": "az-900",
      "difficulty": "Medium",
      "question": "Which of the following factors is generally NOT directly considered when calculating the Total Cost of Ownership (TCO) for an Azure solution using the TCO Calculator?",
      "options": [
        "Hardware and software costs",
        "Datacenter electricity costs",
        "Staff training costs for Azure administration",
        "Networking and storage costs"
      ],
      "correctAnswer": "Staff training costs for Azure administration"
    },
    {
      "id": 16,
      "category": "az-900",
      "difficulty": "Medium",
      "question": "What does a Service Level Agreement (SLA) in Azure primarily define?",
      "options": [
        "The pricing structure for Azure services",
        "The responsibilities of the customer for data backup",
        "The uptime and performance guarantees for Azure services",
        "The types of data that can be stored in Azure"
      ],
      "correctAnswer": "The uptime and performance guarantees for Azure services"
    },
    {
      "id": 17,
      "category": "az-900",
      "difficulty": "Medium",
      "question": "Which Azure management tool is a cross-platform command-line tool that allows you to connect to Azure and execute administrative commands on Azure resources?",
      "options": [
        "Azure Portal",
        "Azure Cloud Shell",
        "Azure PowerShell",
        "Azure CLI"
      ],
      "correctAnswer": "Azure CLI"
    },
    {
      "id": 18,
      "category": "az-900",
      "difficulty": "Hard",
      "question": "You need to establish a secure, private connection between your on-premises network and your Azure Virtual Network over the public internet. Which Azure service would you use for this purpose?",
      "options": [
        "Azure ExpressRoute",
        "Azure VPN Gateway",
        "Azure Application Gateway",
        "Azure Front Door"
      ],
      "correctAnswer": "Azure VPN Gateway"
    },
    {
      "id": 19,
      "category": "az-900",
      "difficulty": "Hard",
      "question": "You have an Azure subscription and need to grant a user the ability to deploy new virtual machines but NOT delete existing ones. Which built-in Azure role would be most appropriate?",
      "options": [
        "Owner",
        "Contributor",
        "Virtual Machine Contributor",
        "Reader"
      ],
      "correctAnswer": "Virtual Machine Contributor"
    },
    {
      "id": 20,
      "category": "az-900",
      "difficulty": "Hard",
      "question": "You want to prevent accidental deletion or modification of a critical Azure Storage Account. Which feature should you implement?",
      "options": [
        "Azure Policy",
        "Azure Blueprints",
        "Azure Resource Locks",
        "Network Security Groups"
      ],
      "correctAnswer": "Azure Resource Locks"
    },
    {
      "id": 21,
      "category": "az-900",
      "difficulty": "Hard",
      "question": "Which Azure service is designed to connect, monitor, and manage billions of Internet of Things (IoT) devices securely?",
      "options": [
        "Azure Event Hubs",
        "Azure Stream Analytics",
        "Azure IoT Hub",
        "Azure Machine Learning"
      ],
      "correctAnswer": "Azure IoT Hub"
    },
    {
      "id": 22,
      "category": "az-900",
      "difficulty": "Hard",
      "question": "You need to integrate various services, orchestrate complex workflows, and build enterprise-grade integration solutions in a serverless manner. Which Azure service is best suited for this?",
      "options": [
        "Azure Functions",
        "Azure Logic Apps",
        "Azure Event Grid",
        "Azure Service Bus"
      ],
      "correctAnswer": "Azure Logic Apps"
    },
    {
      "id": 23,
      "category": "az-900",
      "difficulty": "Hard",
      "question": "Where can you find detailed information about Azure's compliance offerings, certifications, and regulatory standards, such as ISO, HIPAA, and GDPR?",
      "options": [
        "Azure Pricing Calculator",
        "Azure Service Health",
        "Microsoft Trust Center",
        "Azure Advisor"
      ],
      "correctAnswer": "Microsoft Trust Center"
    },
    {
      "id": 24,
      "category": "az-900",
      "difficulty": "Hard",
      "question": "Which cost optimization feature in Azure allows you to reserve compute capacity for 1 or 3 years, resulting in significant discounts compared to pay-as-you-go pricing?",
      "options": [
        "Azure DevTest Labs",
        "Azure Spot Virtual Machines",
        "Azure Reservations",
        "Azure Cost Management budgets"
      ],
      "correctAnswer": "Azure Reservations"
    },
    {
      "id": 25,
      "category": "az-900",
      "difficulty": "Hard",
      "question": "Which Azure service provides a centralized hub for monitoring the health of your Azure environment, including service issues, planned maintenance, and health advisories?",
      "options": [
        "Azure Monitor",
        "Azure Log Analytics",
        "Azure Advisor",
        "Azure Service Health"
      ],
      "correctAnswer": "Azure Service Health"
    },
    {
      "id": 26,
      "category": "az-104",
      "difficulty": "Easy",
      "question": "Which Azure AD role is required to manage all aspects of Azure AD and Microsoft 365 services?",
      "options": [
        "Global Administrator",
        "User Administrator",
        "Billing Administrator",
        "Service Administrator"
      ],
      "correctAnswer": "Global Administrator"
    },
    {
      "id": 27,
      "category": "az-104",
      "difficulty": "Easy",
      "question": "Which Azure storage redundancy option replicates data across multiple data centers within a single region?",
      "options": [
        "LRS",
        "ZRS",
        "GRS",
        "RA-GRS"
      ],
      "correctAnswer": "ZRS"
    },
    {
      "id": 28,
      "category": "az-104",
      "difficulty": "Easy",
      "question": "Which Azure compute service allows you to automatically scale the number of VM instances up or down based on demand?",
      "options": [
        "Azure App Service",
        "Azure Container Instances",
        "Azure Virtual Machine Scale Sets",
        "Azure Kubernetes Service"
      ],
      "correctAnswer": "Azure Virtual Machine Scale Sets"
    },
    {
      "id": 29,
      "category": "az-104",
      "difficulty": "Easy",
      "question": "What is the fundamental building block for your private network in Azure, allowing many types of Azure resources to securely communicate with each other, the internet, and on-premises networks?",
      "options": [
        "Network Security Group",
        "Virtual Network Gateway",
        "Virtual Network",
        "Azure Firewall"
      ],
      "correctAnswer": "Virtual Network"
    },
    {
      "id": 30,
      "category": "az-104",
      "difficulty": "Easy",
      "question": "Which Azure service provides a comprehensive solution for collecting, analyzing, and acting on telemetry from your cloud and on-premises environments?",
      "options": [
        "Azure Security Center",
        "Azure Cost Management",
        "Azure Monitor",
        "Azure Advisor"
      ],
      "correctAnswer": "Azure Monitor"
    },
    {
      "id": 31,
      "category": "az-104",
      "difficulty": "Easy",
      "question": "What is the logical container that holds related resources for an Azure solution?",
      "options": [
        "Subscription",
        "Management Group",
        "Resource Group",
        "Availability Set"
      ],
      "correctAnswer": "Resource Group"
    },
    {
      "id": 32,
      "category": "az-104",
      "difficulty": "Easy",
      "question": "Which Azure Blob storage access tier is optimized for storing data that is infrequently accessed and stored for at least 30 days?",
      "options": [
        "Hot",
        "Cool",
        "Archive",
        "Premium"
      ],
      "correctAnswer": "Cool"
    },
    {
      "id": 33,
      "category": "az-104",
      "difficulty": "Easy",
      "question": "What type of Azure resource allows you to filter network traffic to and from Azure resources in an Azure virtual network?",
      "options": [
        "Azure Firewall",
        "VPN Gateway",
        "Network Security Group",
        "Application Gateway"
      ],
      "correctAnswer": "Network Security Group"
    },
    {
      "id": 34,
      "category": "az-104",
      "difficulty": "Medium",
      "question": "You need to create an Azure custom role that allows users to start and stop virtual machines but not delete them. Which action should be included in the `actions` array of the custom role definition to allow starting VMs?",
      "options": [
        "Microsoft.Compute/virtualMachines/write",
        "Microsoft.Compute/virtualMachines/start/action",
        "Microsoft.Compute/virtualMachines/powerOff/action",
        "Microsoft.Compute/virtualMachines/restart/action"
      ],
      "correctAnswer": "Microsoft.Compute/virtualMachines/start/action"
    },
    {
      "id": 35,
      "category": "az-104",
      "difficulty": "Medium",
      "question": "You want to grant temporary, time-limited access to a specific blob in an Azure Storage account without sharing the account access keys. Which security mechanism should you use?",
      "options": [
        "Azure Active Directory RBAC",
        "Access policies",
        "Shared Access Signature (SAS)",
        "Storage account firewall"
      ],
      "correctAnswer": "Shared Access Signature (SAS)"
    },
    {
      "id": 36,
      "category": "az-104",
      "difficulty": "Medium",
      "question": "Your company needs to ensure maximum uptime for a critical application running on Azure VMs. The application requires at least two VMs to be active at all times, and you want to protect against both hardware failures and datacenter power outages within a region. Which Azure feature should you use?",
      "options": [
        "Availability Sets",
        "Availability Zones",
        "Azure Site Recovery",
        "Virtual Machine Scale Sets"
      ],
      "correctAnswer": "Availability Zones"
    },
    {
      "id": 37,
      "category": "az-104",
      "difficulty": "Medium",
      "question": "You need to establish a secure connection between your on-premises network and an Azure Virtual Network. The connection must use IPsec VPN. Which Azure resource is required in the Azure Virtual Network to facilitate this connection?",
      "options": [
        "Azure Application Gateway",
        "Azure Firewall",
        "Virtual Network Gateway",
        "Network Watcher"
      ],
      "correctAnswer": "Virtual Network Gateway"
    },
    {
      "id": 38,
      "category": "az-104",
      "difficulty": "Medium",
      "question": "You want to receive an email notification when the CPU utilization of a specific Azure VM exceeds 90% for 5 minutes. Which component of an Azure Monitor alert rule would specify the email address for notification?",
      "options": [
        "Condition",
        "Action Group",
        "Scope",
        "Severity"
      ],
      "correctAnswer": "Action Group"
    },
    {
      "id": 39,
      "category": "az-104",
      "difficulty": "Medium",
      "question": "You have an Azure Policy that states all new virtual machines must be deployed with managed disks. If a user attempts to deploy a VM with unmanaged disks, the deployment should fail. Which policy effect should you configure?",
      "options": [
        "Audit",
        "Deny",
        "Append",
        "Modify"
      ],
      "correctAnswer": "Deny"
    },
    {
      "id": 40,
      "category": "az-104",
      "difficulty": "Medium",
      "question": "You need to deploy a single Docker container to Azure quickly without managing underlying servers or orchestrators. You also need a pay-per-second billing model. Which Azure compute service is best suited for this scenario?",
      "options": [
        "Azure Kubernetes Service (AKS)",
        "Azure App Service",
        "Azure Container Instances (ACI)",
        "Azure Virtual Machines"
      ],
      "correctAnswer": "Azure Container Instances (ACI)"
    },
    {
      "id": 41,
      "category": "az-104",
      "difficulty": "Medium",
      "question": "Your company has an on-premises file server, and you want to extend its capabilities to Azure while maintaining local file access performance and providing cloud backup. Which Azure storage service is designed for this scenario?",
      "options": [
        "Azure Blob Storage",
        "Azure NetApp Files",
        "Azure Data Lake Storage Gen2",
        "Azure Files Sync"
      ],
      "correctAnswer": "Azure Files Sync"
    },
    {
      "id": 42,
      "category": "az-104",
      "difficulty": "Medium",
      "question": "You have multiple virtual networks in Azure, and resources in these virtual networks need to resolve private DNS names for other resources within the same or peered virtual networks. Which Azure DNS feature should you use?",
      "options": [
        "Azure Public DNS",
        "Custom DNS Servers",
        "Azure DNS Private Zones",
        "Azure Traffic Manager"
      ],
      "correctAnswer": "Azure DNS Private Zones"
    },
    {
      "id": 43,
      "category": "az-104",
      "difficulty": "Hard",
      "question": "You are designing a highly available web application in Azure. The application requires SSL termination, cookie-based session affinity, and URL-based routing. Which Azure networking service should you use?",
      "options": [
        "Azure Load Balancer (Standard SKU)",
        "Azure Front Door",
        "Azure Application Gateway",
        "Azure Traffic Manager"
      ],
      "correctAnswer": "Azure Application Gateway"
    },
    {
      "id": 44,
      "category": "az-104",
      "difficulty": "Hard",
      "question": "An administrator requires Global Administrator permissions for a short period to perform a critical tenant-wide configuration change. After the change, their permissions should automatically revert to a less privileged role. Which Azure AD feature can enforce this temporary elevation of privileges and automatic demotion?",
      "options": [
        "Azure AD Identity Protection",
        "Azure AD Conditional Access",
        "Azure AD Privileged Identity Management (PIM)",
        "Azure AD Access Reviews"
      ],
      "correctAnswer": "Azure AD Privileged Identity Management (PIM)"
    },
    {
      "id": 45,
      "category": "az-104",
      "difficulty": "Hard",
      "question": "You need to ensure that certain critical audit logs stored in Azure Blob Storage cannot be modified or deleted for a specific retention period, even by users with administrative privileges. Which Azure Blob Storage feature should you configure?",
      "options": [
        "Soft delete",
        "Versioning",
        "Point-in-time restore",
        "Immutability policies"
      ],
      "correctAnswer": "Immutability policies"
    },
    {
      "id": 46,
      "category": "az-104",
      "difficulty": "Hard",
      "question": "You are deploying an Azure Kubernetes Service (AKS) cluster. Your network team requires that pods in the AKS cluster have IP addresses from a pre-existing virtual network subnet and that these pod IPs are directly routable from on-premises networks connected via VPN. Which AKS network configuration model should you choose?",
      "options": [
        "Kubenet networking",
        "Azure CNI networking",
        "Basic networking",
        "Advanced networking"
      ],
      "correctAnswer": "Azure CNI networking"
    },
    {
      "id": 47,
      "category": "az-104",
      "difficulty": "Hard",
      "question": "Your organization needs to deploy new environments (e.g., Dev, Test, Prod) that consistently adhere to specific compliance standards, including resource naming conventions, RBAC assignments, and Azure Policy definitions, without manual intervention for each deployment. Which Azure service is designed to orchestrate the deployment of environmental templates that enforce standards and compliance?",
      "options": [
        "Azure Resource Manager templates",
        "Azure Policy",
        "Azure Blueprints",
        "Azure DevOps Pipelines"
      ],
      "correctAnswer": "Azure Blueprints"
    },
    {
      "id": 48,
      "category": "az-104",
      "difficulty": "Hard",
      "question": "You have multiple subnets within an Azure Virtual Network, each hosting different tiers of an application (Web, Application, Database). You need to control traffic *between* these subnets, implement threat intelligence-based filtering, and inspect outbound HTTP/HTTPS traffic from all subnets to the internet. Which Azure networking service is best suited for this comprehensive control?",
      "options": [
        "Network Security Groups (NSGs)",
        "Azure DDoS Protection",
        "Azure Firewall",
        "Azure Application Gateway"
      ],
      "correctAnswer": "Azure Firewall"
    },
    {
      "id": 49,
      "category": "az-104",
      "difficulty": "Hard",
      "question": "You are analyzing Azure Activity Log data in Azure Monitor using KQL. You need to find all `Microsoft.Compute/virtualMachines/delete` operations that occurred in the last 24 hours, group them by `Caller`, and count the number of deletions per caller. Which KQL query achieves this?",
      "options": [
        "AzureActivity | where OperationName == \"Delete Virtual Machine\" | summarize count() by Caller | top 100 by count_",
        "AzureActivity | where TimeGenerated > ago(24h) and OperationNameValue contains \"delete\" and ResourceType == \"Microsoft.Compute/virtualMachines\" | summarize DeletionCount = count() by Caller",
        "AzureActivity | where TimeGenerated > ago(24h) and OperationNameValue == \"Microsoft.Compute/virtualMachines/delete\" | summarize DeletionCount = count() by Caller",
        "ActivityLogs | where TimeGenerated > ago(24h) and OperationName == \"Delete Virtual Machine\" | summarize count() by Initiator"
      ],
      "correctAnswer": "AzureActivity | where TimeGenerated > ago(24h) and OperationNameValue == \"Microsoft.Compute/virtualMachines/delete\" | summarize DeletionCount = count() by Caller"
    },
    {
      "id": 50,
      "category": "az-104",
      "difficulty": "Hard",
      "question": "A critical Azure VM running an application becomes corrupted. You have configured Azure Backup for this VM. You need to restore the entire VM to its most recent healthy state, including its operating system, data disks, and network configuration, as quickly as possible. Which restore option should you choose?",
      "options": [
        "File-level restore",
        "Disk restore",
        "Replace existing VM restore",
        "Create new VM restore"
      ],
      "correctAnswer": "Create new VM restore"
    },
    {
      "id": 51,
      "category": "az-204",
      "difficulty": "Easy",
      "question": "Which Azure compute service is best suited for hosting a web application that requires autoscaling, load balancing, and continuous deployment, without managing underlying virtual machines?",
      "options": [
        "Azure Kubernetes Service (AKS)",
        "Azure Functions",
        "Azure Virtual Machines (VMs)",
        "Azure App Service"
      ],
      "correctAnswer": "Azure App Service"
    },
    {
      "id": 52,
      "category": "az-204",
      "difficulty": "Easy",
      "question": "You need to store large amounts of unstructured data, such as images and videos, that can be accessed globally via HTTP/HTTPS. Which Azure storage solution should you use?",
      "options": [
        "Azure Files",
        "Azure Table Storage",
        "Azure Blob Storage",
        "Azure Queue Storage"
      ],
      "correctAnswer": "Azure Blob Storage"
    },
    {
      "id": 53,
      "category": "az-204",
      "difficulty": "Easy",
      "question": "What is the primary purpose of Azure Key Vault?",
      "options": [
        "To store and manage application logs",
        "To monitor network traffic and security events",
        "To manage and secure cryptographic keys, secrets, and certificates",
        "To deploy and manage virtual machines"
      ],
      "correctAnswer": "To manage and secure cryptographic keys, secrets, and certificates"
    },
    {
      "id": 54,
      "category": "az-204",
      "difficulty": "Easy",
      "question": "Which of the following triggers allows an Azure Function to execute code in response to a new message being added to a storage queue?",
      "options": [
        "HTTP Trigger",
        "Timer Trigger",
        "Blob Trigger",
        "Queue Trigger"
      ],
      "correctAnswer": "Queue Trigger"
    },
    {
      "id": 55,
      "category": "az-204",
      "difficulty": "Easy",
      "question": "What is an Azure AD Managed Identity primarily used for?",
      "options": [
        "To log in to the Azure portal as a developer",
        "To grant an Azure resource (like a VM or App Service) an identity that can authenticate to other Azure services (e.g., Key Vault) without storing credentials in code",
        "To manage user access to on-premises applications",
        "To create and manage custom roles in Azure RBAC"
      ],
      "correctAnswer": "To grant an Azure resource (like a VM or App Service) an identity that can authenticate to other Azure services (e.g., Key Vault) without storing credentials in code"
    },
    {
      "id": 56,
      "category": "az-204",
      "difficulty": "Easy",
      "question": "You need to implement a messaging solution where applications can send small, disconnected messages to be processed asynchronously by other applications. Which Azure service is most suitable?",
      "options": [
        "Azure Service Bus Topics",
        "Azure Event Grid",
        "Azure Queue Storage",
        "Azure Logic Apps"
      ],
      "correctAnswer": "Azure Queue Storage"
    },
    {
      "id": 57,
      "category": "az-204",
      "difficulty": "Easy",
      "question": "Which Azure service provides a comprehensive solution for collecting, analyzing, and acting on telemetry data from your cloud and on-premises environments?",
      "options": [
        "Azure Cost Management",
        "Azure DevOps",
        "Azure Monitor",
        "Azure Advisor"
      ],
      "correctAnswer": "Azure Monitor"
    },
    {
      "id": 58,
      "category": "az-204",
      "difficulty": "Easy",
      "question": "Which deployment slot type is used for staging and testing new versions of an Azure App Service application before swapping to production?",
      "options": [
        "Swap Slot",
        "Development Slot",
        "Production Slot",
        "Staging Slot"
      ],
      "correctAnswer": "Staging Slot"
    },
    {
      "id": 59,
      "category": "az-204",
      "difficulty": "Medium",
      "question": "You are developing a microservices-based application where each microservice needs to run in a container, scale independently, and be orchestrated efficiently across a cluster of virtual machines. Which Azure compute service is the most appropriate choice?",
      "options": [
        "Azure Functions",
        "Azure Container Instances (ACI)",
        "Azure App Service",
        "Azure Kubernetes Service (AKS)"
      ],
      "correctAnswer": "Azure Kubernetes Service (AKS)"
    },
    {
      "id": 60,
      "category": "az-204",
      "difficulty": "Medium",
      "question": "Your Azure Web App needs to securely access a connection string stored in Azure Key Vault. What is the recommended and most secure way to achieve this without hardcoding credentials?",
      "options": [
        "Store the connection string directly in the App Service application settings and mark it as a secret.",
        "Retrieve the connection string from Key Vault using a Shared Access Signature (SAS) token.",
        "Assign a Managed Identity to the App Service and grant it 'Get' permission on the Key Vault secret.",
        "Use a certificate stored on the App Service to authenticate to Key Vault."
      ],
      "correctAnswer": "Assign a Managed Identity to the App Service and grant it 'Get' permission on the Key Vault secret."
    },
    {
      "id": 61,
      "category": "az-204",
      "difficulty": "Medium",
      "question": "You are designing a globally distributed application using Azure Cosmos DB. Your application requires strong consistency for write operations but can tolerate eventual consistency for read operations to maximize throughput and availability. Which consistency level should you choose?",
      "options": [
        "Strong",
        "Bounded Staleness",
        "Consistent Prefix",
        "Session"
      ],
      "correctAnswer": "Session"
    },
    {
      "id": 62,
      "category": "az-204",
      "difficulty": "Medium",
      "question": "You need to send notifications to different microservices whenever a specific event occurs, such as a new file being uploaded to Blob Storage. The subscribers need to receive these events immediately. Which Azure messaging service is best suited for this publish-subscribe scenario with real-time event delivery?",
      "options": [
        "Azure Service Bus Queues",
        "Azure Event Hubs",
        "Azure Event Grid",
        "Azure Queue Storage"
      ],
      "correctAnswer": "Azure Event Grid"
    },
    {
      "id": 63,
      "category": "az-204",
      "difficulty": "Medium",
      "question": "An Azure App Service hosts a web application that frequently accesses data from a backend API. To improve performance and reduce the load on the backend, you want to implement a caching solution. Which Azure service would you integrate with the App Service for this purpose?",
      "options": [
        "Azure Data Factory",
        "Azure Content Delivery Network (CDN)",
        "Azure Redis Cache",
        "Azure Storage Cache"
      ],
      "correctAnswer": "Azure Redis Cache"
    },
    {
      "id": 64,
      "category": "az-204",
      "difficulty": "Medium",
      "question": "Your application stores critical data in Azure Blob Storage. To ensure data durability and availability in case of a regional outage, you want to replicate your data across multiple Azure regions. Which redundancy option should you choose?",
      "options": [
        "Locally Redundant Storage (LRS)",
        "Zone Redundant Storage (ZRS)",
        "Geo-Redundant Storage (GRS)",
        "Read-Access Geo-Redundant Storage (RA-GRS)"
      ],
      "correctAnswer": "Geo-Redundant Storage (GRS)"
    },
    {
      "id": 65,
      "category": "az-204",
      "difficulty": "Medium",
      "question": "You have an Azure Function App that processes messages from an Azure Service Bus Queue. The function occasionally fails due to transient issues. You want to automatically retry failed operations with an exponential back-off strategy. How can you configure this for your Durable Function?",
      "options": [
        "Implement a custom `try-catch` block with a `Thread.Sleep()` in the function code.",
        "Configure a `retryPolicy` in the `host.json` file for the specific trigger.",
        "Set the message's `TimeToLive` property on the Service Bus queue.",
        "Deploy the function to a premium plan and enable auto-retry in the portal."
      ],
      "correctAnswer": "Configure a `retryPolicy` in the `host.json` file for the specific trigger."
    },
    {
      "id": 66,
      "category": "az-204",
      "difficulty": "Medium",
      "question": "You are deploying a Node.js web application to Azure App Service. This application uses environment variables for configuration. Which is the most appropriate way to manage these environment variables in App Service?",
      "options": [
        "Hardcode them directly into the application's source code.",
        "Store them in a `.env` file and deploy it with the application.",
        "Configure them as Application settings in the App Service's configuration section.",
        "Use Azure Disk Storage to store a configuration file."
      ],
      "correctAnswer": "Configure them as Application settings in the App Service's configuration section."
    },
    {
      "id": 67,
      "category": "az-204",
      "difficulty": "Medium",
      "question": "You're troubleshooting an Azure Function that experiences intermittent failures. You need to capture detailed diagnostic information, including dependency calls and custom metrics. Which Azure service should you integrate with your Function App for this purpose?",
      "options": [
        "Azure Monitor Activity Log",
        "Azure Log Analytics workspace",
        "Azure Network Watcher",
        "Azure Application Insights"
      ],
      "correctAnswer": "Azure Application Insights"
    },
    {
      "id": 68,
      "category": "az-204",
      "difficulty": "Hard",
      "question": "You are designing a serverless solution to process images uploaded to an Azure Blob Storage container. The solution needs to perform resizing, watermarking, and then store the processed images in another container. You also need to notify an external system upon successful completion. What is the most efficient and scalable serverless architecture for this scenario?",
      "options": [
        "Azure Logic App with a Blob connector -> Azure Function for processing -> Azure Queue Storage for notification.",
        "Azure Event Grid subscription to Blob Storage events -> Azure Function for image processing and storing results -> Azure Service Bus Topic for notification.",
        "An Azure VM running a custom script to poll Blob Storage -> local image processing -> upload to new container -> send HTTP request for notification.",
        "Azure App Service web job polling Blob Storage -> in-app processing -> direct database update for notification."
      ],
      "correctAnswer": "Azure Event Grid subscription to Blob Storage events -> Azure Function for image processing and storing results -> Azure Service Bus Topic for notification."
    },
    {
      "id": 69,
      "category": "az-204",
      "difficulty": "Hard",
      "question": "You need to host multiple single-page applications (SPAs) on a custom domain (e.g., `app.contoso.com`) using Azure App Service, and ensure secure communication with SSL/TLS certificates stored in Azure Key Vault. What is the correct sequence of steps to configure this?",
      "options": [
        "Upload the certificate to App Service -> Add custom domain -> Configure SSL binding.",
        "Import certificate into Key Vault -> Create App Service -> Add custom domain -> Configure SSL binding using Key Vault certificate URI.",
        "Create App Service -> Generate self-signed certificate in App Service -> Bind to custom domain.",
        "Upload certificate to App Service -> Create App Service Environment -> Add custom domain."
      ],
      "correctAnswer": "Import certificate into Key Vault -> Create App Service -> Add custom domain -> Configure SSL binding using Key Vault certificate URI."
    },
    {
      "id": 70,
      "category": "az-204",
      "difficulty": "Hard",
      "question": "You are developing a high-throughput, low-latency e-commerce application using Azure Cosmos DB. To optimize performance, you need to choose an appropriate partition key for your `Orders` collection. Orders are frequently queried by `customerId` and less frequently by `orderDate`. Which partition key strategy is best for this scenario?",
      "options": [
        "Use `orderId` as the partition key.",
        "Use `orderDate` as the partition key to distribute data by time.",
        "Use a synthetic partition key that combines `customerId` and `orderId`.",
        "Use `customerId` as the partition key to ensure queries by customer ID are single-partition queries."
      ],
      "correctAnswer": "Use `customerId` as the partition key to ensure queries by customer ID are single-partition queries."
    },
    {
      "id": 71,
      "category": "az-204",
      "difficulty": "Hard",
      "question": "You are building an IoT solution where devices send telemetry data to Azure IoT Hub. You need to route specific messages (e.g., temperature readings above a threshold) to an Azure Function for immediate processing and other messages to Azure Data Lake Storage for batch analytics. How should you configure this routing?",
      "options": [
        "Use Azure Event Grid to filter and route messages from IoT Hub.",
        "Implement custom routing logic within a single Azure Function that consumes all IoT Hub messages.",
        "Configure message routing rules directly within Azure IoT Hub, specifying endpoints for the Azure Function and Data Lake Storage.",
        "Use Azure Stream Analytics to process and route data from IoT Hub."
      ],
      "correctAnswer": "Configure message routing rules directly within Azure IoT Hub, specifying endpoints for the Azure Function and Data Lake Storage."
    },
    {
      "id": 72,
      "category": "az-204",
      "difficulty": "Hard",
      "question": "You are designing an API Management instance to protect and expose backend APIs. You need to implement client certificate authentication to secure access to the backend API. Which policy should you use in Azure API Management for this purpose?",
      "options": [
        "The `<validate-jwt>` policy to validate JWT tokens.",
        "The `<check-header>` policy to check for a custom header with certificate information.",
        "The `<authentication-certificate>` policy to present a client certificate to the backend.",
        "The `<ip-filter>` policy to restrict access based on IP address."
      ],
      "correctAnswer": "The `<authentication-certificate>` policy to present a client certificate to the backend."
    },
    {
      "id": 73,
      "category": "az-204",
      "difficulty": "Hard",
      "question": "Your Azure Web App needs to connect to an Azure SQL Database that is secured behind a Virtual Network (VNet) and private endpoint. The Web App is also deployed to a VNet. How should you ensure secure and private communication between the Web App and the SQL Database?",
      "options": [
        "Enable 'Allow Azure services and resources to access this server' on the SQL Database firewall.",
        "Configure a VNet integration for the Web App and ensure the Web App's VNet can route to the SQL Database's private endpoint VNet.",
        "Expose the SQL Database publicly and restrict access using the Web App's public IP in the SQL Database firewall.",
        "Use a VPN Gateway to establish a connection between the Web App and the SQL Database."
      ],
      "correctAnswer": "Configure a VNet integration for the Web App and ensure the Web App's VNet can route to the SQL Database's private endpoint VNet."
    },
    {
      "id": 74,
      "category": "az-204",
      "difficulty": "Hard",
      "question": "You have a globally distributed application with a frontend hosted in Azure App Service and a backend API hosted in Azure Functions. Both are deployed in multiple regions. You need to provide a single, highly available entry point for clients, route traffic to the closest healthy endpoint, and automatically failover in case of a regional outage. Which Azure service should you use for this global traffic management?",
      "options": [
        "Azure Front Door",
        "Azure Application Gateway",
        "Azure Load Balancer",
        "Azure DNS"
      ],
      "correctAnswer": "Azure Front Door"
    },
    {
      "id": 75,
      "category": "az-204",
      "difficulty": "Hard",
      "question": "You are deploying a containerized application to Azure Kubernetes Service (AKS). The application requires access to sensitive configuration data and secrets (e.g., database connection strings, API keys) at runtime. What is the most secure and recommended way to manage these secrets in AKS?",
      "options": [
        "Embed secrets directly into the Docker image.",
        "Store secrets as environment variables in the Kubernetes deployment manifest.",
        "Use Kubernetes Secrets objects, integrated with Azure Key Vault using the Azure Key Vault Provider for Secrets Store CSI Driver.",
        "Mount secrets from an Azure File Share volume."
      ],
      "correctAnswer": "Use Kubernetes Secrets objects, integrated with Azure Key Vault using the Azure Key Vault Provider for Secrets Store CSI Driver."
    },
    {
      "id": 76,
      "category": "az-305",
      "difficulty": "Easy",
      "question": "Which Azure AD built-in role is required to manage all aspects of Azure AD, including users, groups, and applications?",
      "options": [
        "Global Administrator",
        "User Administrator",
        "Application Administrator",
        "Security Administrator"
      ],
      "correctAnswer": "Global Administrator"
    },
    {
      "id": 77,
      "category": "az-305",
      "difficulty": "Medium",
      "question": "You need to design a storage solution for infrequently accessed archival data that must be cost-effective for long-term retention. Which Azure Blob Storage access tier would you recommend?",
      "options": [
        "Hot",
        "Cool",
        "Archive",
        "Premium"
      ],
      "correctAnswer": "Archive"
    },
    {
      "id": 78,
      "category": "az-305",
      "difficulty": "Hard",
      "question": "You are designing a solution to securely connect an Azure Virtual Network to an Azure Storage Account, ensuring all traffic traverses the Microsoft backbone and is not exposed to the public internet. You implement Azure Private Link for the storage account. What additional DNS configuration is typically required in your virtual network to resolve the private endpoint's FQDN to its private IP address?",
      "options": [
        "Configure a custom DNS server in the VNet pointing to an on-premises DNS",
        "Use Azure Provided DNS and ensure Private DNS Zone is linked to the VNet",
        "Manually add an A record to the Azure Public DNS",
        "Modify the host file on each VM"
      ],
      "correctAnswer": "Use Azure Provided DNS and ensure Private DNS Zone is linked to the VNet"
    },
    {
      "id": 79,
      "category": "az-305",
      "difficulty": "Medium",
      "question": "Your application runs on Azure Kubernetes Service (AKS) and experiences varying loads. You need to ensure the AKS cluster can automatically scale the number of nodes based on demand. Which AKS feature should you configure?",
      "options": [
        "Horizontal Pod Autoscaler (HPA)",
        "Cluster Autoscaler",
        "Virtual Kubelet",
        "Azure Container Instances (ACI) Connector"
      ],
      "correctAnswer": "Cluster Autoscaler"
    },
    {
      "id": 80,
      "category": "az-305",
      "difficulty": "Easy",
      "question": "You need to prevent accidental deletion of a critical Azure SQL Database. Which Azure governance feature should you use?",
      "options": [
        "Azure Policy",
        "Azure Blueprints",
        "Azure Resource Locks",
        "Management Groups"
      ],
      "correctAnswer": "Azure Resource Locks"
    },
    {
      "id": 81,
      "category": "az-305",
      "difficulty": "Hard",
      "question": "You are troubleshooting a performance issue in an Azure Web App. You need to correlate application insights request data with infrastructure metrics (CPU, Memory) from VMs running in the same subscription, all ingested into a single Log Analytics workspace. Which KQL operator would be most suitable to join data from `requests` table (Application Insights) and `Perf` table (VM performance) based on timestamp and resource ID?",
      "options": [
        "`union`",
        "`join`",
        "`merge`",
        "`extend`"
      ],
      "correctAnswer": "`join`"
    },
    {
      "id": 82,
      "category": "az-305",
      "difficulty": "Medium",
      "question": "You are designing a highly available application that needs to distribute traffic across multiple Virtual Machines in different availability zones within an Azure region. Which Azure Load Balancer SKU is required to support zone-redundant frontend IP configurations?",
      "options": [
        "Basic",
        "Standard",
        "Gateway",
        "Internal"
      ],
      "correctAnswer": "Standard"
    },
    {
      "id": 83,
      "category": "az-305",
      "difficulty": "Easy",
      "question": "Which Azure SQL Database deployment option offers the most complete feature set of SQL Server and supports hosting multiple databases within a single instance, while still being a fully managed service?",
      "options": [
        "Azure SQL Database (Single Database)",
        "Azure SQL Managed Instance",
        "Azure SQL Database (Elastic Pool)",
        "SQL Server on Azure VM"
      ],
      "correctAnswer": "Azure SQL Managed Instance"
    },
    {
      "id": 84,
      "category": "az-305",
      "difficulty": "Hard",
      "question": "You are designing a serverless solution that processes a high volume of events from an Azure Event Hub, performs a long-running, stateful orchestration of multiple functions, and then stores the final result. Which Azure Function type is best suited for the long-running, stateful orchestration part of this workflow?",
      "options": [
        "HTTP-triggered function",
        "Event Hub-triggered function",
        "Timer-triggered function",
        "Durable Function"
      ],
      "correctAnswer": "Durable Function"
    },
    {
      "id": 85,
      "category": "az-305",
      "difficulty": "Medium",
      "question": "You need to perform a discovery and assessment of your on-premises VMware virtual machines to plan for migration to Azure. Which Azure service should you use to collect performance data, dependencies, and sizing recommendations?",
      "options": [
        "Azure Site Recovery",
        "Azure Migrate",
        "Azure Data Box",
        "Azure Backup"
      ],
      "correctAnswer": "Azure Migrate"
    },
    {
      "id": 86,
      "category": "az-305",
      "difficulty": "Easy",
      "question": "Your organization requires all users to provide an additional verification method beyond their password when signing in to Azure services. Which Azure AD feature provides this capability?",
      "options": [
        "Azure AD Connect",
        "Azure AD Conditional Access",
        "Azure AD Identity Protection",
        "Azure AD Multi-Factor Authentication (MFA)"
      ],
      "correctAnswer": "Azure AD Multi-Factor Authentication (MFA)"
    },
    {
      "id": 87,
      "category": "az-305",
      "difficulty": "Hard",
      "question": "You have three Azure Virtual Networks: VNetA, VNetB, and VNetC. VNetA is peered with VNetB, and VNetB is peered with VNetC. You have a Network Virtual Appliance (NVA) deployed in VNetB. You need to enable resources in VNetA to communicate with resources in VNetC via the NVA in VNetB, without directly peering VNetA and VNetC. What routing configuration is primarily required in VNetA and VNetC to direct traffic to VNetB's NVA for communication between them?",
      "options": [
        "Configure Service Endpoints",
        "Enable Gateway Transit on all peerings",
        "Configure User Defined Routes (UDRs) in VNetA and VNetC",
        "Enable IP Forwarding on the NVA only"
      ],
      "correctAnswer": "Configure User Defined Routes (UDRs) in VNetA and VNetC"
    },
    {
      "id": 88,
      "category": "az-305",
      "difficulty": "Medium",
      "question": "Your organization needs to lift and shift existing on-premises SQL Server Integration Services (SSIS) packages to Azure while minimizing code changes. Which component within Azure Data Factory should you use?",
      "options": [
        "Mapping Data Flows",
        "Data Flow Debug",
        "SSIS Integration Runtime",
        "Copy Activity"
      ],
      "correctAnswer": "SSIS Integration Runtime"
    },
    {
      "id": 89,
      "category": "az-305",
      "difficulty": "Easy",
      "question": "You want to receive an email notification when the CPU utilization of a critical Azure Virtual Machine exceeds 90% for 5 minutes. Which Azure Monitor component should you configure?",
      "options": [
        "Log Analytics Workspace",
        "Application Insights",
        "Metrics Explorer",
        "Alert Rules"
      ],
      "correctAnswer": "Alert Rules"
    },
    {
      "id": 90,
      "category": "az-305",
      "difficulty": "Hard",
      "question": "Your organization requires a disaster recovery solution for critical applications running on Azure VMs with an RTO (Recovery Time Objective) of less than 1 hour and an RPO (Recovery Point Objective) of less than 15 minutes. The solution must support multi-VM consistency for database applications. Which Azure service is best suited for this requirement?",
      "options": [
        "Azure Backup",
        "Azure Site Recovery",
        "Azure SQL Database Geo-Replication",
        "Zone Redundancy"
      ],
      "correctAnswer": "Azure Site Recovery"
    },
    {
      "id": 91,
      "category": "az-305",
      "difficulty": "Medium",
      "question": "You need to deploy a set of identical, load-balanced virtual machines that can automatically scale in and out based on demand. Which Azure compute resource should you choose?",
      "options": [
        "Azure Virtual Machine",
        "Azure App Service",
        "Azure Kubernetes Service (AKS)",
        "Azure Virtual Machine Scale Sets (VMSS)"
      ],
      "correctAnswer": "Azure Virtual Machine Scale Sets (VMSS)"
    },
    {
      "id": 92,
      "category": "az-305",
      "difficulty": "Easy",
      "question": "A new team member needs access to manage all resources within a specific Resource Group, but not resources in other Resource Groups or the subscription itself. At which scope should you assign the appropriate Azure RBAC role?",
      "options": [
        "Management Group",
        "Subscription",
        "Resource Group",
        "Resource"
      ],
      "correctAnswer": "Resource Group"
    },
    {
      "id": 93,
      "category": "az-305",
      "difficulty": "Hard",
      "question": "You have an Azure App Service Web App that needs to securely connect to an Azure SQL Database. The SQL Database is configured to only allow connections from a Private Endpoint within a specific Virtual Network. To enable the Web App to connect to this private endpoint, what is the most secure and recommended networking configuration for the App Service?",
      "options": [
        "Configure the App Service with a Public IP and add it to the SQL Firewall",
        "Use VNet Integration for the App Service and configure the Web App to use the Private Endpoint",
        "Enable Service Endpoints on the App Service subnet",
        "Place the App Service into an App Service Environment (ASE) v3"
      ],
      "correctAnswer": "Use VNet Integration for the App Service and configure the Web App to use the Private Endpoint"
    },
    {
      "id": 94,
      "category": "az-305",
      "difficulty": "Medium",
      "question": "By default, all data written to Azure Storage accounts is encrypted at rest. What type of encryption is primarily used for this default behavior?",
      "options": [
        "Client-side encryption",
        "Server-side encryption with Microsoft-managed keys",
        "Server-side encryption with customer-managed keys (CMK)",
        "Transparent Data Encryption (TDE)"
      ],
      "correctAnswer": "Server-side encryption with Microsoft-managed keys"
    },
    {
      "id": 95,
      "category": "az-305",
      "difficulty": "Easy",
      "question": "You need to ensure that all new Virtual Machines deployed in your subscription have a specific tag applied. If a VM is deployed without this tag, the deployment should fail. Which Azure Policy effect would achieve this?",
      "options": [
        "Audit",
        "Deny",
        "Append",
        "DeployIfNotExists"
      ],
      "correctAnswer": "Deny"
    },
    {
      "id": 96,
      "category": "az-305",
      "difficulty": "Hard",
      "question": "You are designing a data lake solution using Azure Data Lake Storage Gen2. You need to grant fine-grained access control to specific users and groups for files and folders within the data lake, while also being able to use Azure RBAC for higher-level control over the storage account itself. Which two access control mechanisms should you primarily leverage for this scenario?",
      "options": [
        "Shared Access Signatures (SAS) and Azure AD users",
        "Azure RBAC roles and Storage Account Keys",
        "Access Control Lists (ACLs) and Azure RBAC roles",
        "IP network rules and Virtual Network service endpoints"
      ],
      "correctAnswer": "Access Control Lists (ACLs) and Azure RBAC roles"
    },
    {
      "id": 97,
      "category": "az-305",
      "difficulty": "Medium",
      "question": "Your on-premises network needs to securely connect to an Azure Virtual Network over the public internet. You require a highly available connection that uses standard IPsec/IKE protocols. Which Azure VPN Gateway type would you choose for this site-to-site connection?",
      "options": [
        "Basic",
        "VpnGw1",
        "VpnGwLite",
        "ExpressRoute Gateway"
      ],
      "correctAnswer": "VpnGw1"
    },
    {
      "id": 98,
      "category": "az-305",
      "difficulty": "Easy",
      "question": "Which Azure Functions hosting plan is ideal for event-driven, serverless workloads where you pay only for the compute resources consumed by your functions, without needing to provision or manage servers?",
      "options": [
        "Premium Plan",
        "App Service Plan",
        "Dedicated Plan",
        "Consumption Plan"
      ],
      "correctAnswer": "Consumption Plan"
    },
    {
      "id": 99,
      "category": "az-305",
      "difficulty": "Hard",
      "question": "Your organization needs to deploy complex, repeatable environments that adhere to specific compliance standards, including resource assignments, policies, and ARM templates, across multiple subscriptions. You also need to maintain a consistent state for these environments over time. Which Azure governance service is specifically designed for this purpose?",
      "options": [
        "Azure Policy",
        "Azure Resource Manager templates",
        "Management Groups",
        "Azure Blueprints"
      ],
      "correctAnswer": "Azure Blueprints"
    },
    {
      "id": 100,
      "category": "az-305",
      "difficulty": "Medium",
      "question": "You need to implement a backup solution for Azure Virtual Machines that allows for point-in-time recovery and long-term retention. Which Azure resource is the central management entity for these backups?",
      "options": [
        "Storage Account",
        "Azure Blob Storage",
        "Recovery Services Vault",
        "Azure Site Recovery"
      ],
      "correctAnswer": "Recovery Services Vault"
    },
    {
      "id": 101,
      "category": "az-400",
      "difficulty": "Easy",
      "question": "What is the primary purpose of Azure Pipelines in Azure DevOps?",
      "options": [
        "To manage source code repositories",
        "To automate the build, test, and deployment of applications",
        "To track project work items and bugs",
        "To manage user permissions and access"
      ],
      "correctAnswer": "To automate the build, test, and deployment of applications"
    },
    {
      "id": 102,
      "category": "az-400",
      "difficulty": "Easy",
      "question": "Which of the following is a core principle of Continuous Integration (CI)?",
      "options": [
        "Deploying code directly to production without testing",
        "Merging code changes into a shared repository frequently",
        "Waiting for a large batch of features to be completed before merging",
        "Performing extensive manual testing before each release"
      ],
      "correctAnswer": "Merging code changes into a shared repository frequently"
    },
    {
      "id": 103,
      "category": "az-400",
      "difficulty": "Easy",
      "question": "What tool is commonly used for version control in Azure DevOps?",
      "options": [
        "Apache Subversion",
        "Mercurial",
        "Git",
        "Perforce"
      ],
      "correctAnswer": "Git"
    },
    {
      "id": 104,
      "category": "az-400",
      "difficulty": "Easy",
      "question": "Which Azure DevOps service is used for collaborative work item tracking and agile planning?",
      "options": [
        "Azure Pipelines",
        "Azure Boards",
        "Azure Repos",
        "Azure Artifacts"
      ],
      "correctAnswer": "Azure Boards"
    },
    {
      "id": 105,
      "category": "az-400",
      "difficulty": "Easy",
      "question": "What does the 'D' in CI/CD stand for?",
      "options": [
        "Development",
        "Deployment",
        "Definition",
        "Delivery"
      ],
      "correctAnswer": "Deployment"
    },
    {
      "id": 106,
      "category": "az-400",
      "difficulty": "Easy",
      "question": "What is the primary benefit of using infrastructure as code (IaC)?",
      "options": [
        "To manually configure all infrastructure components",
        "To ensure consistency and repeatability in infrastructure provisioning",
        "To reduce the need for developers",
        "To store infrastructure configurations in plain text files only"
      ],
      "correctAnswer": "To ensure consistency and repeatability in infrastructure provisioning"
    },
    {
      "id": 107,
      "category": "az-400",
      "difficulty": "Easy",
      "question": "Which of the following is a common scripting language for defining Azure infrastructure with ARM templates?",
      "options": [
        "Python",
        "PowerShell",
        "JSON",
        "Bash"
      ],
      "correctAnswer": "JSON"
    },
    {
      "id": 108,
      "category": "az-400",
      "difficulty": "Easy",
      "question": "What is a 'pull request' in the context of Git?",
      "options": [
        "A request to push your code to the main branch",
        "A request to review and merge code changes from one branch into another",
        "A request to delete a branch",
        "A request to clone a repository"
      ],
      "correctAnswer": "A request to review and merge code changes from one branch into another"
    },
    {
      "id": 109,
      "category": "az-400",
      "difficulty": "Medium",
      "question": "You are setting up a CI pipeline for a .NET Core application. Which task would you use to restore project dependencies?",
      "options": [
        "AzureRmWebAppDeployment",
        "DotNetCoreCLI@2",
        "CopyFiles@2",
        "Maven@3"
      ],
      "correctAnswer": "DotNetCoreCLI@2"
    },
    {
      "id": 110,
      "category": "az-400",
      "difficulty": "Medium",
      "question": "What is the purpose of a 'release gate' in Azure Pipelines?",
      "options": [
        "To automatically deploy to production after successful tests",
        "To enforce manual approval or automated checks before proceeding to the next stage",
        "To trigger a build whenever code is committed",
        "To define the build agents available for a pipeline"
      ],
      "correctAnswer": "To enforce manual approval or automated checks before proceeding to the next stage"
    },
    {
      "id": 111,
      "category": "az-400",
      "difficulty": "Medium",
      "question": "Which Azure DevOps artifact repository type is suitable for storing NuGet packages?",
      "options": [
        "npm",
        "Maven",
        "NuGet",
        "PyPI"
      ],
      "correctAnswer": "NuGet"
    },
    {
      "id": 112,
      "category": "az-400",
      "difficulty": "Medium",
      "question": "What is the primary advantage of using Azure Pipelines for managing application releases?",
      "options": [
        "It eliminates the need for manual testing",
        "It provides a consistent and repeatable way to deploy applications",
        "It allows developers to directly manage production servers",
        "It is solely focused on source code management"
      ],
      "correctAnswer": "It provides a consistent and repeatable way to deploy applications"
    },
    {
      "id": 113,
      "category": "az-400",
      "difficulty": "Medium",
      "question": "You need to deploy a web application to Azure App Service. Which pipeline task is typically used for this purpose?",
      "options": [
        "PublishBuildArtifacts@1",
        "AzureRmWebAppDeployment@4",
        "Bash@3",
        "PowerShell@2"
      ],
      "correctAnswer": "AzureRmWebAppDeployment@4"
    },
    {
      "id": 114,
      "category": "az-400",
      "difficulty": "Medium",
      "question": "What is a 'build agent' in Azure Pipelines?",
      "options": [
        "A component that runs your application in production",
        "A server or machine that runs your build and deployment jobs",
        "A placeholder for code that needs to be built",
        "A task that is executed as part of a pipeline"
      ],
      "correctAnswer": "A server or machine that runs your build and deployment jobs"
    },
    {
      "id": 115,
      "category": "az-400",
      "difficulty": "Medium",
      "question": "Which of the following is a common tool for managing infrastructure as code on Azure?",
      "options": [
        "Docker Compose",
        "Kubernetes",
        "Terraform",
        "Ansible"
      ],
      "correctAnswer": "Terraform"
    },
    {
      "id": 116,
      "category": "az-400",
      "difficulty": "Medium",
      "question": "What is the purpose of defining stages in an Azure Pipeline?",
      "options": [
        "To group related jobs within a pipeline",
        "To define different environments (e.g., Dev, Test, Prod) for deployment",
        "To specify the build agents to be used",
        "To manage dependencies between tasks"
      ],
      "correctAnswer": "To define different environments (e.g., Dev, Test, Prod) for deployment"
    },
    {
      "id": 117,
      "category": "az-400",
      "difficulty": "Medium",
      "question": "Which of the following is a key characteristic of a 'dark launch' or 'feature flag' strategy?",
      "options": [
        "Releasing a new feature to all users simultaneously",
        "Deploying new features to production but keeping them hidden from users until ready",
        "Rolling back a feature if it causes issues",
        "Performing extensive A/B testing before release"
      ],
      "correctAnswer": "Deploying new features to production but keeping them hidden from users until ready"
    },
    {
      "id": 118,
      "category": "az-400",
      "difficulty": "Hard",
      "question": "You are designing a deployment strategy for a critical application with zero downtime requirements. Which deployment method would be most suitable?",
      "options": [
        "All-at-once deployment",
        "Rolling deployment",
        "Blue-green deployment",
        "Canary release"
      ],
      "correctAnswer": "Blue-green deployment"
    },
    {
      "id": 119,
      "category": "az-400",
      "difficulty": "Hard",
      "question": "When using Azure Pipelines, how can you ensure that a specific task only runs on a particular operating system?",
      "options": [
        "By setting the `condition` property of the task",
        "By specifying the `pool` property with a `demands` clause for the target OS",
        "By using a `script` task with OS-specific commands",
        "By configuring the build agent to only run on that OS"
      ],
      "correctAnswer": "By specifying the `pool` property with a `demands` clause for the target OS"
    },
    {
      "id": 120,
      "category": "az-400",
      "difficulty": "Hard",
      "question": "What is the primary advantage of using Azure Test Plans for software testing?",
      "options": [
        "Automated unit testing execution",
        "Manual and exploratory testing, test planning, and execution tracking",
        "Performance testing and load simulation",
        "Security vulnerability scanning"
      ],
      "correctAnswer": "Manual and exploratory testing, test planning, and execution tracking"
    },
    {
      "id": 121,
      "category": "az-400",
      "difficulty": "Hard",
      "question": "You need to implement a Git strategy where developers work on feature branches and periodically sync with the main branch without creating direct merge conflicts. Which branching strategy is most suitable?",
      "options": [
        "Gitflow",
        "Trunk-Based Development",
        "GitHub Flow",
        "Forking Workflow"
      ],
      "correctAnswer": "Trunk-Based Development"
    },
    {
      "id": 122,
      "category": "az-400",
      "difficulty": "Hard",
      "question": "What is the role of Azure Application Insights in a DevOps solution?",
      "options": [
        "To manage source code repositories",
        "To automate the build and deployment process",
        "To monitor application performance and availability in real-time",
        "To provision and manage Azure infrastructure"
      ],
      "correctAnswer": "To monitor application performance and availability in real-time"
    },
    {
      "id": 123,
      "category": "az-400",
      "difficulty": "Hard",
      "question": "You have a CI pipeline that fails due to inconsistent build environments. Which Azure DevOps service can help you manage and standardize these environments?",
      "options": [
        "Azure Boards",
        "Azure Repos",
        "Azure Artifacts",
        "Azure Pipelines Agents (self-hosted agents with consistent configurations)"
      ],
      "correctAnswer": "Azure Pipelines Agents (self-hosted agents with consistent configurations)"
    },
    {
      "id": 124,
      "category": "az-400",
      "difficulty": "Hard",
      "question": "When implementing security in a CI/CD pipeline, what is the most critical aspect to protect?",
      "options": [
        "Build agent configurations",
        "Source code commit history",
        "Pipeline service connections and secrets",
        "Work item descriptions"
      ],
      "correctAnswer": "Pipeline service connections and secrets"
    },
    {
      "id": 125,
      "category": "az-400",
      "difficulty": "Hard",
      "question": "What is the primary benefit of implementing a 'shift-left' security strategy in DevOps?",
      "options": [
        "To detect and fix security vulnerabilities early in the development lifecycle",
        "To perform security scans only in production environments",
        "To rely solely on manual security reviews",
        "To delay security testing until the final stages of the project"
      ],
      "correctAnswer": "To detect and fix security vulnerabilities early in the development lifecycle"
    },
    {
      "id": 126,
      "category": "az-500",
      "difficulty": "Easy",
      "question": "Which Azure service provides identity and access management for cloud resources?",
      "options": [
        "Azure Storage",
        "Azure Active Directory (Azure AD)",
        "Azure Virtual Machines",
        "Azure SQL Database"
      ],
      "correctAnswer": "Azure Active Directory (Azure AD)"
    },
    {
      "id": 127,
      "category": "az-500",
      "difficulty": "Easy",
      "question": "What is the primary purpose of Azure Key Vault?",
      "options": [
        "To store and manage cryptographic keys and secrets",
        "To deploy and manage virtual machines",
        "To monitor network traffic",
        "To provide content delivery network services"
      ],
      "correctAnswer": "To store and manage cryptographic keys and secrets"
    },
    {
      "id": 128,
      "category": "az-500",
      "difficulty": "Easy",
      "question": "Which of the following is a shared responsibility in Azure's security model?",
      "options": [
        "Physical security of the data centers",
        "Patching the operating system of a PaaS service",
        "Securing the network perimeter of an IaaS virtual machine",
        "Securing the application code deployed to Azure App Service"
      ],
      "correctAnswer": "Physical security of the data centers"
    },
    {
      "id": 129,
      "category": "az-500",
      "difficulty": "Easy",
      "question": "What is the minimum access required for a user to assign an Azure role to another user?",
      "options": [
        "Reader",
        "Contributor",
        "Owner",
        "User Access Administrator"
      ],
      "correctAnswer": "User Access Administrator"
    },
    {
      "id": 130,
      "category": "az-500",
      "difficulty": "Easy",
      "question": "Which Azure service helps in detecting and responding to security threats?",
      "options": [
        "Azure Traffic Manager",
        "Azure Advisor",
        "Azure Security Center",
        "Azure Data Factory"
      ],
      "correctAnswer": "Azure Security Center"
    },
    {
      "id": 131,
      "category": "az-500",
      "difficulty": "Easy",
      "question": "What is the default network access control for Azure resources?",
      "options": [
        "Network Security Groups (NSGs)",
        "Azure Firewall",
        "Azure Private Link",
        "IP Access Control Lists (ACLs)"
      ],
      "correctAnswer": "Network Security Groups (NSGs)"
    },
    {
      "id": 132,
      "category": "az-500",
      "difficulty": "Easy",
      "question": "Which feature in Azure AD enables users to sign in with their on-premises credentials?",
      "options": [
        "Azure AD Domain Services",
        "Azure AD Connect",
        "Azure AD B2C",
        "Azure AD Application Proxy"
      ],
      "correctAnswer": "Azure AD Connect"
    },
    {
      "id": 133,
      "category": "az-500",
      "difficulty": "Easy",
      "question": "What is the primary benefit of using Azure Policy?",
      "options": [
        "To deploy resources",
        "To enforce organizational standards and compliance",
        "To monitor resource performance",
        "To automate application scaling"
      ],
      "correctAnswer": "To enforce organizational standards and compliance"
    },
    {
      "id": 134,
      "category": "az-500",
      "difficulty": "Medium",
      "question": "You have an Azure Web App that needs to connect to an Azure SQL Database. Which is the most secure method to provide the database credentials to the Web App?",
      "options": [
        "Hardcoding the credentials in the application configuration file",
        "Storing the credentials in Azure Key Vault and referencing them in the Web App's application settings",
        "Passing the credentials as query string parameters",
        "Storing the credentials in a public GitHub repository"
      ],
      "correctAnswer": "Storing the credentials in Azure Key Vault and referencing them in the Web App's application settings"
    },
    {
      "id": 135,
      "category": "az-500",
      "difficulty": "Medium",
      "question": "What is the purpose of Just-In-Time (JIT) virtual machine access in Azure Security Center?",
      "options": [
        "To automatically patch all virtual machines",
        "To provide time-limited access to virtual machines, reducing exposure to attack",
        "To enable continuous monitoring of virtual machine performance",
        "To encrypt all data stored on virtual machines"
      ],
      "correctAnswer": "To provide time-limited access to virtual machines, reducing exposure to attack"
    },
    {
      "id": 136,
      "category": "az-500",
      "difficulty": "Medium",
      "question": "Which Azure service can be used to protect against DDoS attacks?",
      "options": [
        "Azure Firewall",
        "Azure Front Door",
        "Azure DDoS Protection Standard",
        "Azure Network Watcher"
      ],
      "correctAnswer": "Azure DDoS Protection Standard"
    },
    {
      "id": 137,
      "category": "az-500",
      "difficulty": "Medium",
      "question": "What is the principle of least privilege in the context of Azure Role-Based Access Control (RBAC)?",
      "options": [
        "Granting users the broadest possible permissions",
        "Granting users only the permissions necessary to perform their job functions",
        "Granting all users the 'Owner' role",
        "Granting permissions based on user's physical location"
      ],
      "correctAnswer": "Granting users only the permissions necessary to perform their job functions"
    },
    {
      "id": 138,
      "category": "az-500",
      "difficulty": "Medium",
      "question": "Which of the following is NOT a benefit of using Azure AD Conditional Access policies?",
      "options": [
        "Enforcing multi-factor authentication (MFA)",
        "Restricting access based on location or device state",
        "Granting administrator privileges automatically",
        "Blocking legacy authentication protocols"
      ],
      "correctAnswer": "Granting administrator privileges automatically"
    },
    {
      "id": 139,
      "category": "az-500",
      "difficulty": "Medium",
      "question": "What is the purpose of Azure Sentinel?",
      "options": [
        "To provide managed Kubernetes services",
        "To build and deploy serverless applications",
        "To provide Security Information and Event Management (SIEM) and Security Orchestration, Automation, and Response (SOAR) capabilities",
        "To manage and secure virtual networks"
      ],
      "correctAnswer": "To provide Security Information and Event Management (SIEM) and Security Orchestration, Automation, and Response (SOAR) capabilities"
    },
    {
      "id": 140,
      "category": "az-500",
      "difficulty": "Medium",
      "question": "When configuring Network Security Groups (NSGs), what is the default action for inbound traffic?",
      "options": [
        "Allow",
        "Deny",
        "Audit",
        "Inspect"
      ],
      "correctAnswer": "Deny"
    },
    {
      "id": 141,
      "category": "az-500",
      "difficulty": "Medium",
      "question": "What is the primary purpose of Azure Private Link?",
      "options": [
        "To expose Azure services to the public internet",
        "To allow private access to Azure services from within your virtual network",
        "To encrypt all network traffic within Azure",
        "To accelerate network performance"
      ],
      "correctAnswer": "To allow private access to Azure services from within your virtual network"
    },
    {
      "id": 142,
      "category": "az-500",
      "difficulty": "Medium",
      "question": "Which Azure service provides centralized security management and advanced threat protection for your cloud and on-premises workloads?",
      "options": [
        "Azure Monitor",
        "Azure Site Recovery",
        "Azure Security Center",
        "Azure DevOps"
      ],
      "correctAnswer": "Azure Security Center"
    },
    {
      "id": 143,
      "category": "az-500",
      "difficulty": "Hard",
      "question": "You need to secure access to your Azure Storage account from a specific virtual network without exposing it to the public internet. Which Azure networking feature should you use?",
      "options": [
        "Azure Firewall",
        "Network Security Groups (NSGs)",
        "Azure Private Link",
        "Azure Web Application Firewall (WAF)"
      ],
      "correctAnswer": "Azure Private Link"
    },
    {
      "id": 144,
      "category": "az-500",
      "difficulty": "Hard",
      "question": "A compliance audit requires that all new virtual machines deployed in your Azure subscription must have disk encryption enabled. Which Azure service can you use to enforce this requirement?",
      "options": [
        "Azure Security Center",
        "Azure Advisor",
        "Azure Policy",
        "Azure Monitor"
      ],
      "correctAnswer": "Azure Policy"
    },
    {
      "id": 145,
      "category": "az-500",
      "difficulty": "Hard",
      "question": "You are designing a multi-tier application in Azure. The web tier needs to communicate with the application tier, and the application tier needs to communicate with the data tier. How should you configure network security to enforce strict communication between tiers?",
      "options": [
        "Use a single Network Security Group (NSG) for all subnets",
        "Implement separate NSGs for each subnet and define explicit allow rules for required traffic between tiers",
        "Disable NSGs entirely for simplicity",
        "Use Azure Firewall to manage all inter-tier communication"
      ],
      "correctAnswer": "Implement separate NSGs for each subnet and define explicit allow rules for required traffic between tiers"
    },
    {
      "id": 146,
      "category": "az-500",
      "difficulty": "Hard",
      "question": "Which of the following Azure AD features provides identity federation with external identity providers like Google or Facebook?",
      "options": [
        "Azure AD Connect",
        "Azure AD Application Proxy",
        "Azure AD B2C",
        "Azure AD Domain Services"
      ],
      "correctAnswer": "Azure AD B2C"
    },
    {
      "id": 147,
      "category": "az-500",
      "difficulty": "Hard",
      "question": "You have sensitive data in Azure Blob Storage. To enhance security, you want to ensure that only specific applications can access the data using managed identities. Which Azure service would you leverage to grant these permissions?",
      "options": [
        "Azure RBAC",
        "Azure AD Conditional Access",
        "Azure Policy",
        "Azure Network Security Groups"
      ],
      "correctAnswer": "Azure RBAC"
    },
    {
      "id": 148,
      "category": "az-500",
      "difficulty": "Hard",
      "question": "What is the primary role of Azure Firewall in a secure Azure architecture?",
      "options": [
        "To provide identity and access management for cloud resources",
        "To enforce network security policies, filter traffic, and provide threat intelligence at the network layer",
        "To store and manage cryptographic keys and secrets",
        "To monitor and alert on security threats across your Azure environment"
      ],
      "correctAnswer": "To enforce network security policies, filter traffic, and provide threat intelligence at the network layer"
    },
    {
      "id": 149,
      "category": "az-500",
      "difficulty": "Hard",
      "question": "You need to implement a solution that detects anomalous activities within your Azure environment and triggers automated responses. Which Azure service is best suited for this purpose?",
      "options": [
        "Azure Monitor",
        "Azure Security Center",
        "Azure Sentinel",
        "Azure Activity Log"
      ],
      "correctAnswer": "Azure Sentinel"
    },
    {
      "id": 150,
      "category": "az-500",
      "difficulty": "Hard",
      "question": "When deploying a critical application in Azure, what is a recommended approach for managing secrets like database connection strings?",
      "options": [
        "Store them directly in application configuration files",
        "Use environment variables",
        "Store them in Azure Key Vault and grant the application's managed identity access to retrieve them",
        "Encrypt them using a custom encryption algorithm"
      ],
      "correctAnswer": "Store them in Azure Key Vault and grant the application's managed identity access to retrieve them"
    },
    {
      "id": 151,
      "category": "sc-900",
      "difficulty": "Easy",
      "question": "What is the primary purpose of Microsoft Entra ID (formerly Azure Active Directory)?",
      "options": [
        "To store and manage files in the cloud",
        "To provide identity and access management for cloud and on-premises applications",
        "To monitor network traffic for security threats",
        "To deploy virtual machines in the cloud"
      ],
      "correctAnswer": "To provide identity and access management for cloud and on-premises applications"
    },
    {
      "id": 152,
      "category": "sc-900",
      "difficulty": "Easy",
      "question": "Which Microsoft security product is designed to protect against identity and access risks?",
      "options": [
        "Microsoft Defender for Endpoint",
        "Microsoft Sentinel",
        "Microsoft Entra ID Protection",
        "Microsoft Purview"
      ],
      "correctAnswer": "Microsoft Entra ID Protection"
    },
    {
      "id": 153,
      "category": "sc-900",
      "difficulty": "Easy",
      "question": "What does MFA stand for in the context of security?",
      "options": [
        "Maximum File Access",
        "Multi-Factor Authentication",
        "Managed File Allocation",
        "Mobile Force Authentication"
      ],
      "correctAnswer": "Multi-Factor Authentication"
    },
    {
      "id": 154,
      "category": "sc-900",
      "difficulty": "Easy",
      "question": "Which Microsoft 365 compliance solution helps manage data lifecycle and retention policies?",
      "options": [
        "Microsoft Defender for Identity",
        "Microsoft Purview Compliance Manager",
        "Microsoft Sentinel",
        "Microsoft Entra ID"
      ],
      "correctAnswer": "Microsoft Purview Compliance Manager"
    },
    {
      "id": 155,
      "category": "sc-900",
      "difficulty": "Easy",
      "question": "What is the core function of Microsoft Defender for Cloud Apps?",
      "options": [
        "To secure endpoints like laptops and desktops",
        "To discover and control the use of SaaS applications",
        "To manage identities and access to applications",
        "To monitor and detect threats in real-time"
      ],
      "correctAnswer": "To discover and control the use of SaaS applications"
    },
    {
      "id": 156,
      "category": "sc-900",
      "difficulty": "Easy",
      "question": "Which of the following is NOT a common principle of least privilege?",
      "options": [
        "Granting users only the permissions they need to perform their job functions",
        "Regularly reviewing and revoking unnecessary permissions",
        "Providing administrative access to all users by default",
        "Implementing role-based access control (RBAC)"
      ],
      "correctAnswer": "Providing administrative access to all users by default"
    },
    {
      "id": 157,
      "category": "sc-900",
      "difficulty": "Easy",
      "question": "What is the primary goal of information protection?",
      "options": [
        "To encrypt all data at rest and in transit",
        "To ensure data is only accessed by authorized individuals and used appropriately",
        "To prevent data loss by backing up all files regularly",
        "To track all data modifications for auditing purposes"
      ],
      "correctAnswer": "To ensure data is only accessed by authorized individuals and used appropriately"
    },
    {
      "id": 158,
      "category": "sc-900",
      "difficulty": "Easy",
      "question": "Microsoft Sentinel is a:",
      "options": [
        "Identity and Access Management solution",
        "Cloud Security Posture Management tool",
        "Security Information and Event Management (SIEM) and Security Orchestration, Automation, and Response (SOAR) solution",
        "Data Loss Prevention (DLP) service"
      ],
      "correctAnswer": "Security Information and Event Management (SIEM) and Security Orchestration, Automation, and Response (SOAR) solution"
    },
    {
      "id": 159,
      "category": "sc-900",
      "difficulty": "Medium",
      "question": "Which Entra ID feature helps organizations reduce the risk of credential compromise by detecting and responding to suspicious sign-in attempts?",
      "options": [
        "Conditional Access",
        "Entra ID Identity Protection",
        "Role-Based Access Control (RBAC)",
        "Self-Service Password Reset (SSPR)"
      ],
      "correctAnswer": "Entra ID Identity Protection"
    },
    {
      "id": 160,
      "category": "sc-900",
      "difficulty": "Medium",
      "question": "What is the primary function of Microsoft Purview Information Protection?",
      "options": [
        "To scan for and classify sensitive data across your organization",
        "To enforce data retention and deletion policies",
        "To monitor user activity for compliance violations",
        "To provide a unified data governance solution"
      ],
      "correctAnswer": "To scan for and classify sensitive data across your organization"
    },
    {
      "id": 161,
      "category": "sc-900",
      "difficulty": "Medium",
      "question": "Conditional Access policies in Entra ID allow administrators to enforce access controls based on conditions such as:",
      "options": [
        "User location and device compliance",
        "Application sensitivity and user role",
        "All of the above",
        "None of the above"
      ],
      "correctAnswer": "All of the above"
    },
    {
      "id": 162,
      "category": "sc-900",
      "difficulty": "Medium",
      "question": "Which of the following best describes the purpose of Microsoft Defender for Endpoint?",
      "options": [
        "To secure cloud applications from unauthorized access",
        "To protect endpoints from advanced threats, detect breaches, and respond to them",
        "To manage identities and enforce authentication policies",
        "To automate security responses and orchestrate incident management"
      ],
      "correctAnswer": "To protect endpoints from advanced threats, detect breaches, and respond to them"
    },
    {
      "id": 163,
      "category": "sc-900",
      "difficulty": "Medium",
      "question": "What is the primary benefit of using Azure Key Vault?",
      "options": [
        "To store and manage encryption keys, secrets, and certificates",
        "To encrypt data at rest within Azure Storage",
        "To manage access control for Azure resources",
        "To monitor network security groups for suspicious activity"
      ],
      "correctAnswer": "To store and manage encryption keys, secrets, and certificates"
    },
    {
      "id": 164,
      "category": "sc-900",
      "difficulty": "Medium",
      "question": "When implementing MFA, which of the following is a common authentication factor?",
      "options": [
        "Something you know (e.g., password)",
        "Something you have (e.g., authenticator app)",
        "Something you are (e.g., fingerprint)",
        "All of the above"
      ],
      "correctAnswer": "All of the above"
    },
    {
      "id": 165,
      "category": "sc-900",
      "difficulty": "Medium",
      "question": "Microsoft Purview Data Loss Prevention (DLP) helps prevent sensitive information from being leaked by:",
      "options": [
        "Encrypting all outgoing emails",
        "Monitoring and blocking sensitive data from being shared or exfiltrated",
        "Restricting access to sensitive files",
        "Automatically deleting sensitive data after a certain period"
      ],
      "correctAnswer": "Monitoring and blocking sensitive data from being shared or exfiltrated"
    },
    {
      "id": 166,
      "category": "sc-900",
      "difficulty": "Medium",
      "question": "What is the primary role of Microsoft Entra Privileged Identity Management (PIM)?",
      "options": [
        "To grant users permanent administrative privileges",
        "To manage, control, and monitor access to important resources",
        "To automatically assign all users to the highest privilege role",
        "To enforce multi-factor authentication for all users"
      ],
      "correctAnswer": "To manage, control, and monitor access to important resources"
    },
    {
      "id": 167,
      "category": "sc-900",
      "difficulty": "Medium",
      "question": "Which of the following is a key benefit of using Microsoft Defender for Identity?",
      "options": [
        "To secure cloud applications from unauthorized access",
        "To detect and investigate advanced threats, identity theft, and malicious actions against your identities in the cloud and on-premises",
        "To manage and secure virtual machines",
        "To provide a centralized platform for security incident management"
      ],
      "correctAnswer": "To detect and investigate advanced threats, identity theft, and malicious actions against your identities in the cloud and on-premises"
    },
    {
      "id": 168,
      "category": "sc-900",
      "difficulty": "Hard",
      "question": "When configuring Conditional Access policies, what is the purpose of the 'Grant' control with 'Require multi-factor authentication' and 'Require device to be marked as compliant'?",
      "options": [
        "To allow users to access resources without any additional checks",
        "To ensure that users are authenticated using MFA and are accessing from a compliant device before granting access",
        "To automatically block access from all devices",
        "To allow access only if MFA is not enabled on the user's account"
      ],
      "correctAnswer": "To ensure that users are authenticated using MFA and are accessing from a compliant device before granting access"
    },
    {
      "id": 169,
      "category": "sc-900",
      "difficulty": "Hard",
      "question": "Which Microsoft Purview feature allows you to discover, classify, and protect sensitive data across your digital estate, including on-premises, multi-cloud, and SaaS applications?",
      "options": [
        "Microsoft Purview Compliance Manager",
        "Microsoft Purview Information Protection",
        "Microsoft Purview Data Lifecycle Management",
        "Microsoft Purview Data Loss Prevention"
      ],
      "correctAnswer": "Microsoft Purview Information Protection"
    },
    {
      "id": 170,
      "category": "sc-900",
      "difficulty": "Hard",
      "question": "In the context of Microsoft Sentinel, what is the purpose of 'Playbooks'?",
      "options": [
        "To store raw security log data",
        "To define custom queries for threat hunting",
        "To automate security response actions based on detected threats",
        "To provide a visual dashboard of security alerts"
      ],
      "correctAnswer": "To automate security response actions based on detected threats"
    },
    {
      "id": 171,
      "category": "sc-900",
      "difficulty": "Hard",
      "question": "What is the concept of 'Zero Trust' in cybersecurity?",
      "options": [
        "Trusting all internal network traffic by default",
        "Never trust, always verify; assume breach, and verify explicitly",
        "Granting broad access to users with administrative roles",
        "Relying solely on perimeter security to protect the network"
      ],
      "correctAnswer": "Never trust, always verify; assume breach, and verify explicitly"
    },
    {
      "id": 172,
      "category": "sc-900",
      "difficulty": "Hard",
      "question": "When configuring Microsoft Entra ID Identity Protection, what is the primary goal of 'Risk Policies'?",
      "options": [
        "To enforce password expiration policies",
        "To define how the organization responds to detected risks related to user identities",
        "To grant administrative privileges to users",
        "To encrypt sensitive data in transit"
      ],
      "correctAnswer": "To define how the organization responds to detected risks related to user identities"
    },
    {
      "id": 173,
      "category": "sc-900",
      "difficulty": "Hard",
      "question": "Which component of Microsoft Purview is responsible for managing data retention and deletion policies to meet compliance requirements?",
      "options": [
        "Microsoft Purview Information Protection",
        "Microsoft Purview Data Lifecycle Management",
        "Microsoft Purview Compliance Manager",
        "Microsoft Purview Audit"
      ],
      "correctAnswer": "Microsoft Purview Data Lifecycle Management"
    },
    {
      "id": 174,
      "category": "sc-900",
      "difficulty": "Hard",
      "question": "When using Microsoft Defender for Cloud Apps, what is a 'Cloud Discovery' report used for?",
      "options": [
        "To detect and block malware on endpoints",
        "To identify and analyze cloud apps used within an organization and assess their risk",
        "To manage user identities and access controls",
        "To automate security incident response workflows"
      ],
      "correctAnswer": "To identify and analyze cloud apps used within an organization and assess their risk"
    },
    {
      "id": 175,
      "category": "sc-900",
      "difficulty": "Hard",
      "question": "What is the primary advantage of using Azure Information Protection (AIP) labels to classify and protect sensitive data?",
      "options": [
        "It automatically encrypts all data stored in Azure",
        "It allows for persistent protection of data that can travel with the data itself, regardless of its location",
        "It replaces the need for multi-factor authentication",
        "It is primarily used for network security monitoring"
      ],
      "correctAnswer": "It allows for persistent protection of data that can travel with the data itself, regardless of its location"
    },
    {
      "id": 176,
      "category": "ai-900",
      "difficulty": "Easy",
      "question": "Which of the following is a core capability of Artificial Intelligence?",
      "options": [
        "Performing complex mathematical calculations faster than a human",
        "Simulating human intelligence in machines",
        "Storing vast amounts of data",
        "Providing internet connectivity"
      ],
      "correctAnswer": "Simulating human intelligence in machines"
    },
    {
      "id": 177,
      "category": "ai-900",
      "difficulty": "Easy",
      "question": "What is Machine Learning (ML)?",
      "options": [
        "A type of artificial intelligence that enables systems to learn from data without being explicitly programmed",
        "A field focused on creating robots that can perform physical tasks",
        "A method for storing and retrieving information efficiently",
        "A process of developing web applications"
      ],
      "correctAnswer": "A type of artificial intelligence that enables systems to learn from data without being explicitly programmed"
    },
    {
      "id": 178,
      "category": "ai-900",
      "difficulty": "Easy",
      "question": "Which Azure service provides pre-trained AI models for tasks like image recognition and natural language processing?",
      "options": [
        "Azure SQL Database",
        "Azure Virtual Machines",
        "Azure Cognitive Services",
        "Azure DevOps"
      ],
      "correctAnswer": "Azure Cognitive Services"
    },
    {
      "id": 179,
      "category": "ai-900",
      "difficulty": "Easy",
      "question": "What is the primary goal of a machine learning model?",
      "options": [
        "To store large datasets",
        "To execute predefined instructions",
        "To make predictions or decisions based on data",
        "To manage network infrastructure"
      ],
      "correctAnswer": "To make predictions or decisions based on data"
    },
    {
      "id": 180,
      "category": "ai-900",
      "difficulty": "Easy",
      "question": "Which of these is an example of supervised learning?",
      "options": [
        "Grouping customers into segments based on their purchasing behavior",
        "Training a model to identify spam emails based on labeled examples of spam and non-spam emails",
        "Finding hidden patterns in customer transaction data",
        "Recommending products to users based on their viewing history"
      ],
      "correctAnswer": "Training a model to identify spam emails based on labeled examples of spam and non-spam emails"
    },
    {
      "id": 181,
      "category": "ai-900",
      "difficulty": "Easy",
      "question": "What does 'training data' refer to in machine learning?",
      "options": [
        "Data used to test the performance of a trained model",
        "Data used to teach a machine learning model",
        "Data generated by the model itself",
        "Data that is not yet processed"
      ],
      "correctAnswer": "Data used to teach a machine learning model"
    },
    {
      "id": 182,
      "category": "ai-900",
      "difficulty": "Easy",
      "question": "Which of the following is NOT a type of artificial intelligence?",
      "options": [
        "Machine Learning",
        "Deep Learning",
        "Robotic Process Automation",
        "Cloud Computing"
      ],
      "correctAnswer": "Cloud Computing"
    },
    {
      "id": 183,
      "category": "ai-900",
      "difficulty": "Easy",
      "question": "What is the term for the process of preparing data for machine learning?",
      "options": [
        "Data mining",
        "Data engineering",
        "Data preprocessing",
        "Data visualization"
      ],
      "correctAnswer": "Data preprocessing"
    },
    {
      "id": 184,
      "category": "ai-900",
      "difficulty": "Medium",
      "question": "Azure Bot Service is primarily used for which purpose?",
      "options": [
        "Deploying virtual machines for AI workloads",
        "Building and deploying intelligent bots",
        "Analyzing large datasets with distributed computing",
        "Creating custom machine learning models from scratch"
      ],
      "correctAnswer": "Building and deploying intelligent bots"
    },
    {
      "id": 185,
      "category": "ai-900",
      "difficulty": "Medium",
      "question": "In unsupervised learning, what is the main objective?",
      "options": [
        "To predict a known outcome based on input features",
        "To find hidden patterns and structures in unlabeled data",
        "To classify data into predefined categories",
        "To identify and correct errors in data"
      ],
      "correctAnswer": "To find hidden patterns and structures in unlabeled data"
    },
    {
      "id": 186,
      "category": "ai-900",
      "difficulty": "Medium",
      "question": "Which Azure Cognitive Service can be used to extract text from images?",
      "options": [
        "Speech to Text",
        "Translator Text",
        "Computer Vision",
        "Text Analytics"
      ],
      "correctAnswer": "Computer Vision"
    },
    {
      "id": 187,
      "category": "ai-900",
      "difficulty": "Medium",
      "question": "What is the primary difference between Machine Learning and Deep Learning?",
      "options": [
        "Deep learning uses more data than machine learning.",
        "Deep learning uses artificial neural networks with multiple layers to learn representations of data.",
        "Machine learning requires explicit feature engineering, while deep learning does not.",
        "Deep learning is only used for image recognition."
      ],
      "correctAnswer": "Deep learning uses artificial neural networks with multiple layers to learn representations of data."
    },
    {
      "id": 188,
      "category": "ai-900",
      "difficulty": "Medium",
      "question": "What is a common use case for Azure's Text Analytics service?",
      "options": [
        "Generating realistic human speech",
        "Translating text between languages",
        "Identifying sentiment, key phrases, and entities in text",
        "Converting spoken language to written text"
      ],
      "correctAnswer": "Identifying sentiment, key phrases, and entities in text"
    },
    {
      "id": 189,
      "category": "ai-900",
      "difficulty": "Medium",
      "question": "Which of the following is a characteristic of reinforcement learning?",
      "options": [
        "It learns from labeled data.",
        "It learns by trial and error, receiving rewards or penalties for its actions.",
        "It aims to find hidden patterns in unlabeled data.",
        "It is primarily used for text analysis."
      ],
      "correctAnswer": "It learns by trial and error, receiving rewards or penalties for its actions."
    },
    {
      "id": 190,
      "category": "ai-900",
      "difficulty": "Medium",
      "question": "What is a 'model' in the context of machine learning?",
      "options": [
        "The raw data used for training",
        "The algorithm used to process data",
        "A trained representation of learned patterns from data",
        "The programming language used to build the AI"
      ],
      "correctAnswer": "A trained representation of learned patterns from data"
    },
    {
      "id": 191,
      "category": "ai-900",
      "difficulty": "Medium",
      "question": "Which Azure service is specifically designed for building, training, and deploying machine learning models at scale?",
      "options": [
        "Azure Machine Learning",
        "Azure Cosmos DB",
        "Azure Functions",
        "Azure Kubernetes Service"
      ],
      "correctAnswer": "Azure Machine Learning"
    },
    {
      "id": 192,
      "category": "ai-900",
      "difficulty": "Medium",
      "question": "What does the 'bias' in a machine learning model refer to?",
      "options": [
        "The tendency of the model to learn from specific types of data",
        "The error introduced by approximating a real-world problem, which may not perfectly capture the underlying patterns",
        "The amount of data used to train the model",
        "The complexity of the model's architecture"
      ],
      "correctAnswer": "The error introduced by approximating a real-world problem, which may not perfectly capture the underlying patterns"
    },
    {
      "id": 193,
      "category": "ai-900",
      "difficulty": "Hard",
      "question": "When evaluating a classification model, what does the 'precision' metric measure?",
      "options": [
        "The proportion of actual positives that were correctly identified",
        "The proportion of predicted positives that were actually correct",
        "The overall accuracy of the model across all classes",
        "The ability of the model to identify all relevant instances"
      ],
      "correctAnswer": "The proportion of predicted positives that were actually correct"
    },
    {
      "id": 194,
      "category": "ai-900",
      "difficulty": "Hard",
      "question": "What is the primary purpose of 'feature engineering' in machine learning?",
      "options": [
        "To reduce the size of the training dataset",
        "To improve the performance of a machine learning model by creating new input features from existing ones",
        "To automatically select the best machine learning algorithm",
        "To visualize the results of model training"
      ],
      "correctAnswer": "To improve the performance of a machine learning model by creating new input features from existing ones"
    },
    {
      "id": 195,
      "category": "ai-900",
      "difficulty": "Hard",
      "question": "Which of the following is a potential ethical concern related to AI?",
      "options": [
        "AI systems performing tasks too efficiently",
        "AI systems exhibiting bias that perpetuates societal inequalities",
        "AI systems requiring too much computational power",
        "AI systems making tasks too easy for humans"
      ],
      "correctAnswer": "AI systems exhibiting bias that perpetuates societal inequalities"
    },
    {
      "id": 196,
      "category": "ai-900",
      "difficulty": "Hard",
      "question": "What is 'overfitting' in machine learning?",
      "options": [
        "When a model performs poorly on both training and test data",
        "When a model learns the training data too well, including its noise and outliers, leading to poor generalization on unseen data",
        "When a model is too simple to capture the underlying patterns in the data",
        "When a model requires an excessive amount of training data"
      ],
      "correctAnswer": "When a model learns the training data too well, including its noise and outliers, leading to poor generalization on unseen data"
    },
    {
      "id": 197,
      "category": "ai-900",
      "difficulty": "Hard",
      "question": "Azure Cognitive Search is a cloud search service that enables developers to add rich search experiences to applications. What is a key benefit of using it with AI?",
      "options": [
        "It automatically generates the AI models for you.",
        "It allows for the integration of AI skills (like image analysis or text extraction) to enrich search indexes.",
        "It provides infinite storage for search data.",
        "It is a purely relational database optimized for search queries."
      ],
      "correctAnswer": "It allows for the integration of AI skills (like image analysis or text extraction) to enrich search indexes."
    },
    {
      "id": 198,
      "category": "ai-900",
      "difficulty": "Hard",
      "question": "What is the purpose of a 'confusion matrix' in machine learning?",
      "options": [
        "To display the relationship between two continuous variables",
        "To summarize the performance of a classification model by showing the counts of true positives, true negatives, false positives, and false negatives",
        "To visualize the distribution of a single variable",
        "To track the progress of model training over time"
      ],
      "correctAnswer": "To summarize the performance of a classification model by showing the counts of true positives, true negatives, false positives, and false negatives"
    },
    {
      "id": 199,
      "category": "ai-900",
      "difficulty": "Hard",
      "question": "Consider a scenario where an AI model is trained on historical sales data to predict future sales. If the model consistently underestimates sales, what might be a contributing factor?",
      "options": [
        "The model is overfitting the data.",
        "The model exhibits high variance.",
        "The training data lacks sufficient historical context for seasonal trends.",
        "The model has too few parameters."
      ],
      "correctAnswer": "The training data lacks sufficient historical context for seasonal trends."
    },
    {
      "id": 200,
      "category": "ai-900",
      "difficulty": "Hard",
      "question": "Which Azure service is suitable for building custom vision models that can classify images or detect objects within images?",
      "options": [
        "Azure Text Analytics",
        "Azure Speech Service",
        "Azure Custom Vision",
        "Azure Form Recognizer"
      ],
      "correctAnswer": "Azure Custom Vision"
    },
    {
      "id": 201,
      "category": "dp-900",
      "difficulty": "Easy",
      "question": "Which Azure service is a relational database service that is managed by Azure?",
      "options": [
        "Azure Blob Storage",
        "Azure Cosmos DB",
        "Azure SQL Database",
        "Azure Data Lake Storage Gen2"
      ],
      "correctAnswer": "Azure SQL Database"
    },
    {
      "id": 202,
      "category": "dp-900",
      "difficulty": "Easy",
      "question": "What is the primary purpose of Azure Blob Storage?",
      "options": [
        "To store structured data for relational databases.",
        "To store unstructured data such as documents, images, and videos.",
        "To process large datasets in parallel.",
        "To provide a managed NoSQL database service."
      ],
      "correctAnswer": "To store unstructured data such as documents, images, and videos."
    },
    {
      "id": 203,
      "category": "dp-900",
      "difficulty": "Easy",
      "question": "Which of the following is a distributed file system in Azure for big data analytics?",
      "options": [
        "Azure Cosmos DB",
        "Azure SQL Database",
        "Azure Data Lake Storage Gen2",
        "Azure Synapse Analytics"
      ],
      "correctAnswer": "Azure Data Lake Storage Gen2"
    },
    {
      "id": 204,
      "category": "dp-900",
      "difficulty": "Easy",
      "question": "What is a key characteristic of Azure Cosmos DB?",
      "options": [
        "It is a strictly relational database.",
        "It is a single-region database service.",
        "It offers multiple data models including document, key-value, and graph.",
        "It requires manual sharding for scalability."
      ],
      "correctAnswer": "It offers multiple data models including document, key-value, and graph."
    },
    {
      "id": 205,
      "category": "dp-900",
      "difficulty": "Easy",
      "question": "Which Azure service is designed for running large-scale data analytics and data warehousing workloads?",
      "options": [
        "Azure Event Hubs",
        "Azure Functions",
        "Azure Synapse Analytics",
        "Azure Queue Storage"
      ],
      "correctAnswer": "Azure Synapse Analytics"
    },
    {
      "id": 206,
      "category": "dp-900",
      "difficulty": "Easy",
      "question": "What is the primary function of Azure Event Hubs?",
      "options": [
        "To store large volumes of unstructured data.",
        "To process real-time data streams.",
        "To manage relational database workloads.",
        "To provide serverless compute capabilities."
      ],
      "correctAnswer": "To process real-time data streams."
    },
    {
      "id": 207,
      "category": "dp-900",
      "difficulty": "Easy",
      "question": "Which storage solution in Azure is optimized for storing and querying large amounts of structured and semi-structured data for analytics?",
      "options": [
        "Azure Files",
        "Azure SQL Database",
        "Azure Data Lake Storage Gen2",
        "Azure Queue Storage"
      ],
      "correctAnswer": "Azure Data Lake Storage Gen2"
    },
    {
      "id": 208,
      "category": "dp-900",
      "difficulty": "Easy",
      "question": "What does SQL stand for in Azure SQL Database?",
      "options": [
        "Structured Query Language",
        "System Query Language",
        "Sequential Query Language",
        "Standard Query Language"
      ],
      "correctAnswer": "Structured Query Language"
    },
    {
      "id": 209,
      "category": "dp-900",
      "difficulty": "Medium",
      "question": "When considering Azure Cosmos DB, which consistency level offers the strongest consistency with the highest latency and lowest throughput?",
      "options": [
        "Session",
        "Bounded Staleness",
        "Strong",
        "Eventual"
      ],
      "correctAnswer": "Strong"
    },
    {
      "id": 210,
      "category": "dp-900",
      "difficulty": "Medium",
      "question": "You need to store historical customer order data for analytical purposes. Which Azure service would be most suitable for a data warehouse solution?",
      "options": [
        "Azure Blob Storage",
        "Azure SQL Database",
        "Azure Data Lake Storage Gen2",
        "Azure Synapse Analytics"
      ],
      "correctAnswer": "Azure Synapse Analytics"
    },
    {
      "id": 211,
      "category": "dp-900",
      "difficulty": "Medium",
      "question": "Which Azure service provides a globally distributed, multi-model database service that supports various APIs?",
      "options": [
        "Azure SQL Database",
        "Azure Cosmos DB",
        "Azure Database for PostgreSQL",
        "Azure Table Storage"
      ],
      "correctAnswer": "Azure Cosmos DB"
    },
    {
      "id": 212,
      "category": "dp-900",
      "difficulty": "Medium",
      "question": "Which of the following is a benefit of using Azure Data Lake Storage Gen2 for big data analytics?",
      "options": [
        "It is optimized for transactional workloads.",
        "It provides ACID compliance for all operations.",
        "It offers hierarchical namespace for efficient data organization.",
        "It is primarily designed for storing single, small files."
      ],
      "correctAnswer": "It offers hierarchical namespace for efficient data organization."
    },
    {
      "id": 213,
      "category": "dp-900",
      "difficulty": "Medium",
      "question": "You are building a real-time analytics solution and need to ingest millions of events per second. Which Azure service is best suited for this purpose?",
      "options": [
        "Azure Queue Storage",
        "Azure Service Bus",
        "Azure Event Grid",
        "Azure Event Hubs"
      ],
      "correctAnswer": "Azure Event Hubs"
    },
    {
      "id": 214,
      "category": "dp-900",
      "difficulty": "Medium",
      "question": "In Azure SQL Database, what is the purpose of indexes?",
      "options": [
        "To enforce data integrity.",
        "To improve query performance by speeding up data retrieval.",
        "To manage user access and permissions.",
        "To define relationships between tables."
      ],
      "correctAnswer": "To improve query performance by speeding up data retrieval."
    },
    {
      "id": 215,
      "category": "dp-900",
      "difficulty": "Medium",
      "question": "Which of the following is NOT a data model supported by Azure Cosmos DB?",
      "options": [
        "Document",
        "Relational",
        "Key-Value",
        "Graph"
      ],
      "correctAnswer": "Relational"
    },
    {
      "id": 216,
      "category": "dp-900",
      "difficulty": "Medium",
      "question": "You need to store large amounts of unstructured data and access it via a REST API. Which Azure service is the most appropriate choice?",
      "options": [
        "Azure SQL Database",
        "Azure Cosmos DB",
        "Azure Blob Storage",
        "Azure Table Storage"
      ],
      "correctAnswer": "Azure Blob Storage"
    },
    {
      "id": 217,
      "category": "dp-900",
      "difficulty": "Medium",
      "question": "Which Azure service allows you to combine data warehousing, big data analytics, and data integration into a single unified experience?",
      "options": [
        "Azure Data Factory",
        "Azure Databricks",
        "Azure Synapse Analytics",
        "Azure Stream Analytics"
      ],
      "correctAnswer": "Azure Synapse Analytics"
    },
    {
      "id": 218,
      "category": "dp-900",
      "difficulty": "Hard",
      "question": "You are designing a solution that requires predictable latency and high throughput for operational workloads. Which Azure data service would be a good candidate if you need to support a variety of data models and global distribution?",
      "options": [
        "Azure SQL Database",
        "Azure Database for PostgreSQL",
        "Azure Cosmos DB",
        "Azure Data Lake Storage Gen2"
      ],
      "correctAnswer": "Azure Cosmos DB"
    },
    {
      "id": 219,
      "category": "dp-900",
      "difficulty": "Hard",
      "question": "When migrating a large, on-premises SQL Server data warehouse to Azure, which service offers native support for T-SQL and can scale to petabytes of data?",
      "options": [
        "Azure Cosmos DB",
        "Azure Blob Storage",
        "Azure SQL Database",
        "Azure Synapse Analytics"
      ],
      "correctAnswer": "Azure Synapse Analytics"
    },
    {
      "id": 220,
      "category": "dp-900",
      "difficulty": "Hard",
      "question": "Consider Azure Cosmos DB's consistency levels. Which level provides a trade-off between consistency, availability, and performance, allowing you to define the maximum staleness of data you can tolerate?",
      "options": [
        "Session",
        "Strong",
        "Bounded Staleness",
        "Eventual"
      ],
      "correctAnswer": "Bounded Staleness"
    },
    {
      "id": 221,
      "category": "dp-900",
      "difficulty": "Hard",
      "question": "You have a large dataset of images stored in Azure Blob Storage and need to perform complex transformations and analysis using a Spark engine. Which Azure service would you integrate with Blob Storage to achieve this?",
      "options": [
        "Azure SQL Database",
        "Azure Cosmos DB",
        "Azure Databricks",
        "Azure Functions"
      ],
      "correctAnswer": "Azure Databricks"
    },
    {
      "id": 222,
      "category": "dp-900",
      "difficulty": "Hard",
      "question": "In the context of data analytics, what is the purpose of partitioning in Azure Data Lake Storage Gen2?",
      "options": [
        "To encrypt data at rest.",
        "To improve query performance by enabling parallel processing and data pruning.",
        "To manage access control lists (ACLs).",
        "To compress files for storage efficiency."
      ],
      "correctAnswer": "To improve query performance by enabling parallel processing and data pruning."
    },
    {
      "id": 223,
      "category": "dp-900",
      "difficulty": "Hard",
      "question": "You need to design a solution that ingests and processes streaming IoT data with low latency and complex event processing capabilities. Which Azure services would be the primary components of this solution?",
      "options": [
        "Azure SQL Database and Azure Blob Storage",
        "Azure Cosmos DB and Azure Data Factory",
        "Azure Event Hubs and Azure Stream Analytics",
        "Azure Data Lake Storage Gen2 and Azure Databricks"
      ],
      "correctAnswer": "Azure Event Hubs and Azure Stream Analytics"
    },
    {
      "id": 224,
      "category": "dp-900",
      "difficulty": "Hard",
      "question": "When managing a highly available and disaster-recoverable relational database in Azure, which feature of Azure SQL Database is crucial?",
      "options": [
        "Geo-replication",
        "Connection pooling",
        "Query optimization",
        "Index fragmentation"
      ],
      "correctAnswer": "Geo-replication"
    },
    {
      "id": 225,
      "category": "dp-900",
      "difficulty": "Hard",
      "question": "You are tasked with building a data lake solution in Azure that needs to support diverse data types and integrate with various analytics services. What is the recommended Azure service for the foundational storage layer of such a solution?",
      "options": [
        "Azure SQL Database",
        "Azure Files",
        "Azure Cosmos DB",
        "Azure Data Lake Storage Gen2"
      ],
      "correctAnswer": "Azure Data Lake Storage Gen2"
    },
    {
      "id": 226,
      "category": "aws-clf",
      "difficulty": "Easy",
      "question": "Which AWS service is a global compute service that lets you rent virtual computers?",
      "options": [
        "Amazon S3",
        "Amazon EC2",
        "Amazon RDS",
        "AWS Lambda"
      ],
      "correctAnswer": "Amazon EC2"
    },
    {
      "id": 227,
      "category": "aws-clf",
      "difficulty": "Easy",
      "question": "What is the primary benefit of using the AWS Cloud over on-premises infrastructure?",
      "options": [
        "Higher upfront hardware costs",
        "Increased operational burden",
        "Scalability and elasticity",
        "Limited global reach"
      ],
      "correctAnswer": "Scalability and elasticity"
    },
    {
      "id": 228,
      "category": "aws-clf",
      "difficulty": "Easy",
      "question": "Which AWS service provides object storage for files and objects?",
      "options": [
        "Amazon EBS",
        "Amazon Glacier",
        "Amazon S3",
        "Amazon EFS"
      ],
      "correctAnswer": "Amazon S3"
    },
    {
      "id": 229,
      "category": "aws-clf",
      "difficulty": "Easy",
      "question": "What is the AWS Shared Responsibility Model?",
      "options": [
        "AWS is responsible for all security in the cloud, and customers are responsible for security on-premises.",
        "Customers are responsible for security *of* the cloud, and AWS is responsible for security *in* the cloud.",
        "AWS is responsible for security *of* the cloud, and customers are responsible for security *in* the cloud.",
        "Customers and AWS share responsibility for all aspects of security, both on-premises and in the cloud."
      ],
      "correctAnswer": "AWS is responsible for security *of* the cloud, and customers are responsible for security *in* the cloud."
    },
    {
      "id": 230,
      "category": "aws-clf",
      "difficulty": "Easy",
      "question": "Which AWS product provides a fully managed relational database service?",
      "options": [
        "Amazon DynamoDB",
        "Amazon Aurora",
        "Amazon RDS",
        "Amazon Redshift"
      ],
      "correctAnswer": "Amazon RDS"
    },
    {
      "id": 231,
      "category": "aws-clf",
      "difficulty": "Easy",
      "question": "What does AWS Trusted Advisor do?",
      "options": [
        "It automatically patches all your AWS resources.",
        "It provides recommendations for cost savings, performance, security, and fault tolerance.",
        "It monitors your network traffic for malicious activity.",
        "It creates backups of your data automatically."
      ],
      "correctAnswer": "It provides recommendations for cost savings, performance, security, and fault tolerance."
    },
    {
      "id": 232,
      "category": "aws-clf",
      "difficulty": "Easy",
      "question": "Which of the following is a global service in AWS?",
      "options": [
        "Amazon EC2 Instance",
        "Amazon S3 Bucket",
        "AWS Identity and Access Management (IAM)",
        "Amazon RDS Database Instance"
      ],
      "correctAnswer": "AWS Identity and Access Management (IAM)"
    },
    {
      "id": 233,
      "category": "aws-clf",
      "difficulty": "Easy",
      "question": "What is the AWS Free Tier?",
      "options": [
        "A permanent way to use AWS services for free.",
        "A limited offer for new customers only.",
        "A way to use certain AWS services for free within specified usage limits.",
        "A program that offers discounts on all AWS services."
      ],
      "correctAnswer": "A way to use certain AWS services for free within specified usage limits."
    },
    {
      "id": 234,
      "category": "aws-clf",
      "difficulty": "Medium",
      "question": "Which AWS compute service allows you to run code without provisioning or managing servers?",
      "options": [
        "Amazon EC2",
        "Amazon ECS",
        "AWS Lambda",
        "Amazon Lightsail"
      ],
      "correctAnswer": "AWS Lambda"
    },
    {
      "id": 235,
      "category": "aws-clf",
      "difficulty": "Medium",
      "question": "What is the purpose of an AWS Region?",
      "options": [
        "A single data center.",
        "A collection of isolated data centers within a geographic area.",
        "A network of servers that spans the entire globe.",
        "A logical grouping of AWS services for specific applications."
      ],
      "correctAnswer": "A collection of isolated data centers within a geographic area."
    },
    {
      "id": 236,
      "category": "aws-clf",
      "difficulty": "Medium",
      "question": "Which AWS service is used to manage users, groups, and permissions for AWS resources?",
      "options": [
        "AWS Organizations",
        "AWS CloudTrail",
        "AWS Identity and Access Management (IAM)",
        "AWS Config"
      ],
      "correctAnswer": "AWS Identity and Access Management (IAM)"
    },
    {
      "id": 237,
      "category": "aws-clf",
      "difficulty": "Medium",
      "question": "What are Availability Zones (AZs)?",
      "options": [
        "Different AWS Regions.",
        "Independent data centers within an AWS Region, designed to be isolated from failures in other AZs.",
        "Virtual machines running on AWS.",
        "Different types of storage provided by AWS."
      ],
      "correctAnswer": "Independent data centers within an AWS Region, designed to be isolated from failures in other AZs."
    },
    {
      "id": 238,
      "category": "aws-clf",
      "difficulty": "Medium",
      "question": "Which pricing model allows you to pay only for the compute capacity you use?",
      "options": [
        "Reserved Instances",
        "Spot Instances",
        "On-Demand Instances",
        "Savings Plans"
      ],
      "correctAnswer": "On-Demand Instances"
    },
    {
      "id": 239,
      "category": "aws-clf",
      "difficulty": "Medium",
      "question": "What is the purpose of Amazon Virtual Private Cloud (VPC)?",
      "options": [
        "To provide a secure, private network for your AWS resources.",
        "To automatically scale your applications.",
        "To monitor your AWS resource usage.",
        "To store large amounts of data."
      ],
      "correctAnswer": "To provide a secure, private network for your AWS resources."
    },
    {
      "id": 240,
      "category": "aws-clf",
      "difficulty": "Medium",
      "question": "Which of the following is a benefit of using AWS elastic load balancing?",
      "options": [
        "It automatically patches your EC2 instances.",
        "It distributes incoming application traffic across multiple targets, such as EC2 instances.",
        "It provides a persistent network connection to your instances.",
        "It encrypts all data stored in S3."
      ],
      "correctAnswer": "It distributes incoming application traffic across multiple targets, such as EC2 instances."
    },
    {
      "id": 241,
      "category": "aws-clf",
      "difficulty": "Medium",
      "question": "What is the role of AWS CloudFormation?",
      "options": [
        "To monitor the performance of your AWS resources.",
        "To provide automated provisioning of AWS infrastructure as code.",
        "To manage user access and permissions.",
        "To provide secure object storage."
      ],
      "correctAnswer": "To provide automated provisioning of AWS infrastructure as code."
    },
    {
      "id": 242,
      "category": "aws-clf",
      "difficulty": "Medium",
      "question": "Which AWS service is designed for long-term archival of data at a low cost?",
      "options": [
        "Amazon S3",
        "Amazon EBS",
        "Amazon Glacier",
        "Amazon EFS"
      ],
      "correctAnswer": "Amazon Glacier"
    },
    {
      "id": 243,
      "category": "aws-clf",
      "difficulty": "Hard",
      "question": "A company is experiencing unpredictable spikes in website traffic and needs a solution that can automatically scale its web servers up and down to handle the load. Which AWS service would be most appropriate?",
      "options": [
        "Amazon EC2 Auto Scaling",
        "AWS Lambda",
        "Amazon SQS",
        "Amazon EFS"
      ],
      "correctAnswer": "Amazon EC2 Auto Scaling"
    },
    {
      "id": 244,
      "category": "aws-clf",
      "difficulty": "Hard",
      "question": "You need to grant an application running on an EC2 instance read-only access to objects in an S3 bucket. What is the most secure and recommended way to achieve this?",
      "options": [
        "Embed the AWS access key and secret access key directly into the application code.",
        "Create an IAM user with programmatic access and store the credentials on the EC2 instance.",
        "Create an IAM role with a policy granting read-only access to the S3 bucket and associate it with the EC2 instance.",
        "Make the S3 bucket publicly accessible."
      ],
      "correctAnswer": "Create an IAM role with a policy granting read-only access to the S3 bucket and associate it with the EC2 instance."
    },
    {
      "id": 245,
      "category": "aws-clf",
      "difficulty": "Hard",
      "question": "Which AWS service provides a distributed, fully managed graph database service?",
      "options": [
        "Amazon DynamoDB",
        "Amazon DocumentDB",
        "Amazon Neptune",
        "Amazon Keyspaces (for Apache Cassandra)"
      ],
      "correctAnswer": "Amazon Neptune"
    },
    {
      "id": 246,
      "category": "aws-clf",
      "difficulty": "Hard",
      "question": "A customer wants to migrate their on-premises relational database to the AWS Cloud with minimal downtime. Which AWS service can help facilitate this migration?",
      "options": [
        "AWS Data Pipeline",
        "AWS Database Migration Service (DMS)",
        "AWS Storage Gateway",
        "AWS Glue"
      ],
      "correctAnswer": "AWS Database Migration Service (DMS)"
    },
    {
      "id": 247,
      "category": "aws-clf",
      "difficulty": "Hard",
      "question": "What is the principle of least privilege in AWS IAM?",
      "options": [
        "Granting users the maximum possible permissions to perform their tasks.",
        "Granting users only the permissions necessary to perform their tasks.",
        "Granting all users administrator access by default.",
        "Limiting access to only one AWS service per user."
      ],
      "correctAnswer": "Granting users only the permissions necessary to perform their tasks."
    },
    {
      "id": 248,
      "category": "aws-clf",
      "difficulty": "Hard",
      "question": "Which of the following is a key benefit of using AWS consolidated billing?",
      "options": [
        "It allows for granular cost allocation to individual AWS accounts within an organization.",
        "It enables automatic security compliance checks for all accounts.",
        "It provides a single bill for all accounts, simplifying payment and potential volume discounts.",
        "It automatically optimizes the performance of all resources across accounts."
      ],
      "correctAnswer": "It provides a single bill for all accounts, simplifying payment and potential volume discounts."
    },
    {
      "id": 249,
      "category": "aws-clf",
      "difficulty": "Hard",
      "question": "A company is developing a web application that requires a highly available and durable object storage solution. Which AWS service is best suited for this requirement?",
      "options": [
        "Amazon EBS",
        "Amazon EFS",
        "Amazon S3",
        "Amazon Instance Store"
      ],
      "correctAnswer": "Amazon S3"
    },
    {
      "id": 250,
      "category": "aws-clf",
      "difficulty": "Hard",
      "question": "What is AWS Well-Architected Framework?",
      "options": [
        "A set of security best practices for AWS.",
        "A set of design principles and best practices to help customers build secure, high-performing, resilient, and efficient systems in the AWS Cloud.",
        "A tool for automating infrastructure deployments.",
        "A service for monitoring resource utilization."
      ],
      "correctAnswer": "A set of design principles and best practices to help customers build secure, high-performing, resilient, and efficient systems in the AWS Cloud."
    },
    {
      "id": 251,
      "category": "aws-saa",
      "difficulty": "Easy",
      "question": "Which AWS service can be used to store and retrieve objects of any type?",
      "options": [
        "Amazon EBS",
        "Amazon S3",
        "Amazon RDS",
        "Amazon DynamoDB"
      ],
      "correctAnswer": "Amazon S3"
    },
    {
      "id": 252,
      "category": "aws-saa",
      "difficulty": "Easy",
      "question": "What is the primary purpose of an AWS Virtual Private Cloud (VPC)?",
      "options": [
        "To provide a managed database service",
        "To provision virtual machines",
        "To define a private network in the AWS Cloud",
        "To distribute network traffic across multiple targets"
      ],
      "correctAnswer": "To define a private network in the AWS Cloud"
    },
    {
      "id": 253,
      "category": "aws-saa",
      "difficulty": "Easy",
      "question": "Which AWS service provides relational database capabilities?",
      "options": [
        "Amazon DynamoDB",
        "Amazon Aurora",
        "Amazon S3",
        "Amazon ElastiCache"
      ],
      "correctAnswer": "Amazon Aurora"
    },
    {
      "id": 254,
      "category": "aws-saa",
      "difficulty": "Easy",
      "question": "What does AWS Auto Scaling do?",
      "options": [
        "Automatically scales up or down resources based on demand",
        "Manages application deployments",
        "Provides object-level storage",
        "Encrypts data at rest and in transit"
      ],
      "correctAnswer": "Automatically scales up or down resources based on demand"
    },
    {
      "id": 255,
      "category": "aws-saa",
      "difficulty": "Easy",
      "question": "Which AWS service is a content delivery network (CDN)?",
      "options": [
        "AWS Lambda",
        "Amazon CloudFront",
        "Amazon VPC",
        "Amazon EC2"
      ],
      "correctAnswer": "Amazon CloudFront"
    },
    {
      "id": 256,
      "category": "aws-saa",
      "difficulty": "Easy",
      "question": "What is the maximum storage capacity for a single Amazon S3 object?",
      "options": [
        "5 TB",
        "50 TB",
        "Unlimited",
        "100 TB"
      ],
      "correctAnswer": "5 TB"
    },
    {
      "id": 257,
      "category": "aws-saa",
      "difficulty": "Easy",
      "question": "Which IAM action is used to grant permissions to users, groups, or roles?",
      "options": [
        "IAM Policy",
        "IAM Role",
        "IAM Group",
        "IAM User"
      ],
      "correctAnswer": "IAM Policy"
    },
    {
      "id": 258,
      "category": "aws-saa",
      "difficulty": "Easy",
      "question": "What is the purpose of AWS Elastic Load Balancing (ELB)?",
      "options": [
        "To automatically launch and manage EC2 instances",
        "To distribute incoming application traffic across multiple targets",
        "To provide a scalable, in-memory cache",
        "To store and retrieve data in a key-value format"
      ],
      "correctAnswer": "To distribute incoming application traffic across multiple targets"
    },
    {
      "id": 259,
      "category": "aws-saa",
      "difficulty": "Medium",
      "question": "A company needs to host a highly available and fault-tolerant web application. Which combination of AWS services would be most suitable?",
      "options": [
        "Amazon EC2, Auto Scaling, and an Elastic Load Balancer",
        "AWS Lambda and Amazon API Gateway",
        "Amazon S3 and CloudFront",
        "Amazon RDS Multi-AZ and an EC2 instance"
      ],
      "correctAnswer": "Amazon EC2, Auto Scaling, and an Elastic Load Balancer"
    },
    {
      "id": 260,
      "category": "aws-saa",
      "difficulty": "Medium",
      "question": "You are designing a solution that requires decoupling components and ensuring reliable message delivery between them. Which AWS service is best suited for this purpose?",
      "options": [
        "Amazon SQS",
        "Amazon Kinesis",
        "AWS Step Functions",
        "Amazon SNS"
      ],
      "correctAnswer": "Amazon SQS"
    },
    {
      "id": 261,
      "category": "aws-saa",
      "difficulty": "Medium",
      "question": "A company wants to store large amounts of unstructured data and access it with low latency for analytics. Which storage service should they consider?",
      "options": [
        "Amazon EBS",
        "Amazon Glacier",
        "Amazon S3",
        "Amazon EFS"
      ],
      "correctAnswer": "Amazon S3"
    },
    {
      "id": 262,
      "category": "aws-saa",
      "difficulty": "Medium",
      "question": "You need to create a custom virtual network for your AWS resources. Which service would you use?",
      "options": [
        "AWS Direct Connect",
        "Amazon VPC",
        "AWS Transit Gateway",
        "AWS VPN"
      ],
      "correctAnswer": "Amazon VPC"
    },
    {
      "id": 263,
      "category": "aws-saa",
      "difficulty": "Medium",
      "question": "Which IAM best practice involves granting only the permissions necessary for a user or service to perform its intended task?",
      "options": [
        "Principle of Least Privilege",
        "Role-Based Access Control",
        "Identity Federation",
        "MFA Enforcement"
      ],
      "correctAnswer": "Principle of Least Privilege"
    },
    {
      "id": 264,
      "category": "aws-saa",
      "difficulty": "Medium",
      "question": "A company is migrating its on-premises relational database to AWS. They require a managed database that offers high availability and durability. Which service would be the most appropriate choice?",
      "options": [
        "Amazon EC2 with a self-managed database",
        "Amazon RDS",
        "Amazon DynamoDB",
        "Amazon ElastiCache"
      ],
      "correctAnswer": "Amazon RDS"
    },
    {
      "id": 265,
      "category": "aws-saa",
      "difficulty": "Medium",
      "question": "You need to run code in response to an event, without provisioning or managing servers. Which AWS service should you use?",
      "options": [
        "Amazon EC2",
        "AWS Lambda",
        "Amazon ECS",
        "AWS Batch"
      ],
      "correctAnswer": "AWS Lambda"
    },
    {
      "id": 266,
      "category": "aws-saa",
      "difficulty": "Medium",
      "question": "Which AWS service allows you to encrypt data at rest and in transit for various AWS services?",
      "options": [
        "AWS IAM",
        "AWS KMS",
        "AWS Secrets Manager",
        "AWS Certificate Manager"
      ],
      "correctAnswer": "AWS KMS"
    },
    {
      "id": 267,
      "category": "aws-saa",
      "difficulty": "Medium",
      "question": "You have a distributed application that needs to share a file system across multiple EC2 instances in different Availability Zones. Which AWS service is suitable for this requirement?",
      "options": [
        "Amazon S3",
        "Amazon EBS",
        "Amazon EFS",
        "Amazon Instance Store"
      ],
      "correctAnswer": "Amazon EFS"
    },
    {
      "id": 268,
      "category": "aws-saa",
      "difficulty": "Hard",
      "question": "A company is experiencing performance issues with its monolithic application. They want to break it down into smaller, independently deployable services. Which architectural pattern would be most appropriate?",
      "options": [
        "Monolithic Architecture",
        "Serverless Architecture",
        "Microservices Architecture",
        "Event-Driven Architecture"
      ],
      "correctAnswer": "Microservices Architecture"
    },
    {
      "id": 269,
      "category": "aws-saa",
      "difficulty": "Hard",
      "question": "You need to design a highly available and fault-tolerant data warehouse solution for analyzing petabytes of data. Which AWS services would you consider?",
      "options": [
        "Amazon RDS, Amazon EC2, and Auto Scaling",
        "Amazon S3, AWS Glue, and Amazon Redshift",
        "Amazon DynamoDB, AWS Lambda, and Amazon API Gateway",
        "Amazon ElastiCache and Amazon ElasticSearch"
      ],
      "correctAnswer": "Amazon S3, AWS Glue, and Amazon Redshift"
    },
    {
      "id": 270,
      "category": "aws-saa",
      "difficulty": "Hard",
      "question": "A financial institution requires a solution that ensures data immutability and provides a verifiable audit trail for all transactions. Which AWS service can help achieve this?",
      "options": [
        "Amazon S3 Versioning",
        "AWS CloudTrail",
        "Amazon DynamoDB",
        "Amazon QLDB"
      ],
      "correctAnswer": "Amazon QLDB"
    },
    {
      "id": 271,
      "category": "aws-saa",
      "difficulty": "Hard",
      "question": "You are designing a disaster recovery strategy for your critical applications. Which AWS concepts are fundamental to achieving resilience across multiple geographic locations?",
      "options": [
        "Availability Zones and Regions",
        "VPCs and Subnets",
        "Elastic IPs and Load Balancers",
        "Instance Types and Storage Volumes"
      ],
      "correctAnswer": "Availability Zones and Regions"
    },
    {
      "id": 272,
      "category": "aws-saa",
      "difficulty": "Hard",
      "question": "A company needs to securely connect its on-premises data center to its AWS VPC. Which solution provides a dedicated, private network connection?",
      "options": [
        "AWS VPN",
        "AWS Direct Connect",
        "AWS Transit Gateway",
        "Amazon VPC Peering"
      ],
      "correctAnswer": "AWS Direct Connect"
    },
    {
      "id": 273,
      "category": "aws-saa",
      "difficulty": "Hard",
      "question": "You are building a real-time analytics pipeline. Data needs to be ingested, processed, and analyzed with low latency. Which combination of AWS services would be most appropriate?",
      "options": [
        "Amazon S3, AWS Batch, and Amazon RDS",
        "Amazon Kinesis, AWS Lambda, and Amazon Redshift",
        "Amazon EC2, AWS Data Pipeline, and Amazon S3",
        "Amazon DynamoDB, AWS Glue, and Amazon EMR"
      ],
      "correctAnswer": "Amazon Kinesis, AWS Lambda, and Amazon Redshift"
    },
    {
      "id": 274,
      "category": "aws-saa",
      "difficulty": "Hard",
      "question": "Which AWS security service helps protect your applications from distributed denial-of-service (DDoS) attacks?",
      "options": [
        "AWS WAF",
        "AWS Shield",
        "Amazon GuardDuty",
        "AWS Security Hub"
      ],
      "correctAnswer": "AWS Shield"
    },
    {
      "id": 275,
      "category": "aws-saa",
      "difficulty": "Hard",
      "question": "You need to implement a robust caching strategy to reduce database load and improve application performance for frequently accessed read data. Which AWS service is designed for this purpose?",
      "options": [
        "Amazon DynamoDB Accelerator (DAX)",
        "Amazon RDS Read Replicas",
        "Amazon ElastiCache",
        "Amazon Aurora Serverless"
      ],
      "correctAnswer": "Amazon ElastiCache"
    },
    {
      "id": 276,
      "category": "aws-dva",
      "difficulty": "Easy",
      "question": "Which AWS service is a fully managed NoSQL database service that provides fast and predictable performance with seamless scalability?",
      "options": [
        "Amazon RDS",
        "Amazon DynamoDB",
        "Amazon Redshift",
        "Amazon ElastiCache"
      ],
      "correctAnswer": "Amazon DynamoDB"
    },
    {
      "id": 277,
      "category": "aws-dva",
      "difficulty": "Easy",
      "question": "What is the primary purpose of AWS Lambda?",
      "options": [
        "To manage virtual machines in the cloud",
        "To run code without provisioning or managing servers",
        "To store large amounts of unstructured data",
        "To create and manage relational databases"
      ],
      "correctAnswer": "To run code without provisioning or managing servers"
    },
    {
      "id": 278,
      "category": "aws-dva",
      "difficulty": "Easy",
      "question": "Which AWS SDK provides a client for interacting with AWS services from Python applications?",
      "options": [
        "Boto3",
        "AWS SDK for Java",
        "AWS SDK for .NET",
        "AWS SDK for Node.js"
      ],
      "correctAnswer": "Boto3"
    },
    {
      "id": 279,
      "category": "aws-dva",
      "difficulty": "Easy",
      "question": "What is the main advantage of using Amazon S3 for storing application assets?",
      "options": [
        "Low latency for compute-intensive operations",
        "High durability and availability",
        "Automatic scaling of CPU and memory",
        "Managed relational database capabilities"
      ],
      "correctAnswer": "High durability and availability"
    },
    {
      "id": 280,
      "category": "aws-dva",
      "difficulty": "Easy",
      "question": "Which AWS service is used for serverless container orchestration?",
      "options": [
        "Amazon EC2",
        "Amazon ECS",
        "AWS Fargate",
        "Amazon EKS"
      ],
      "correctAnswer": "AWS Fargate"
    },
    {
      "id": 281,
      "category": "aws-dva",
      "difficulty": "Easy",
      "question": "What is the purpose of an IAM Role in AWS?",
      "options": [
        "To define the network configuration for an EC2 instance",
        "To grant temporary permissions to an AWS resource or service",
        "To encrypt data at rest in S3 buckets",
        "To monitor the performance of AWS services"
      ],
      "correctAnswer": "To grant temporary permissions to an AWS resource or service"
    },
    {
      "id": 282,
      "category": "aws-dva",
      "difficulty": "Easy",
      "question": "Which AWS service provides a message queue for decoupling distributed systems?",
      "options": [
        "Amazon SNS",
        "Amazon SQS",
        "Amazon Kinesis",
        "Amazon MQ"
      ],
      "correctAnswer": "Amazon SQS"
    },
    {
      "id": 283,
      "category": "aws-dva",
      "difficulty": "Easy",
      "question": "What is the primary function of Amazon API Gateway?",
      "options": [
        "To manage relational databases",
        "To create, publish, maintain, monitor, and secure APIs",
        "To deploy and manage containerized applications",
        "To store and retrieve large files"
      ],
      "correctAnswer": "To create, publish, maintain, monitor, and secure APIs"
    },
    {
      "id": 284,
      "category": "aws-dva",
      "difficulty": "Medium",
      "question": "A developer is building a web application that needs to store user session data for quick retrieval. Which AWS service is most suitable for this purpose, prioritizing low latency and high throughput?",
      "options": [
        "Amazon RDS",
        "Amazon DynamoDB",
        "Amazon S3",
        "Amazon ElastiCache"
      ],
      "correctAnswer": "Amazon ElastiCache"
    },
    {
      "id": 285,
      "category": "aws-dva",
      "difficulty": "Medium",
      "question": "Your application needs to process images uploaded by users. You want to use a serverless approach to automatically resize these images. Which AWS services would you combine for this task?",
      "options": [
        "Amazon EC2 and Amazon S3",
        "AWS Lambda and Amazon S3",
        "Amazon RDS and AWS Lambda",
        "Amazon API Gateway and Amazon SQS"
      ],
      "correctAnswer": "AWS Lambda and Amazon S3"
    },
    {
      "id": 286,
      "category": "aws-dva",
      "difficulty": "Medium",
      "question": "You are developing a microservices application where services need to communicate asynchronously. You need a reliable way to deliver messages between services. Which AWS service is the best choice for durable message queuing?",
      "options": [
        "Amazon SNS",
        "Amazon Kinesis Data Streams",
        "Amazon SQS",
        "Amazon EventBridge"
      ],
      "correctAnswer": "Amazon SQS"
    },
    {
      "id": 287,
      "category": "aws-dva",
      "difficulty": "Medium",
      "question": "A developer is writing a Python application that needs to read data from an Amazon S3 bucket. Which method in the Boto3 library would be used to download an object from S3?",
      "options": [
        "bucket.upload_file()",
        "bucket.download_file()",
        "s3.create_bucket()",
        "bucket.delete_object()"
      ],
      "correctAnswer": "bucket.download_file()"
    },
    {
      "id": 288,
      "category": "aws-dva",
      "difficulty": "Medium",
      "question": "Your application requires a way to securely store and manage secrets like database credentials and API keys. Which AWS service is designed for this purpose?",
      "options": [
        "AWS KMS",
        "AWS Secrets Manager",
        "Amazon RDS",
        "Amazon S3"
      ],
      "correctAnswer": "AWS Secrets Manager"
    },
    {
      "id": 289,
      "category": "aws-dva",
      "difficulty": "Medium",
      "question": "When deploying a new version of your application to an EC2 instance using CodeDeploy, what deployment type offers the least downtime by gradually shifting traffic to the new instances?",
      "options": [
        "In-place deployment",
        "All-at-once deployment",
        "Rolling deployment",
        "Blue/green deployment"
      ],
      "correctAnswer": "Rolling deployment"
    },
    {
      "id": 290,
      "category": "aws-dva",
      "difficulty": "Medium",
      "question": "You are building a RESTful API using AWS Lambda and API Gateway. You need to pass data from the API Gateway request to your Lambda function. How is this data typically accessed within the Lambda function?",
      "options": [
        "Through environment variables",
        "Through the `event` parameter passed to the handler function",
        "By making a separate API call to API Gateway",
        "By reading from an S3 bucket"
      ],
      "correctAnswer": "Through the `event` parameter passed to the handler function"
    },
    {
      "id": 291,
      "category": "aws-dva",
      "difficulty": "Medium",
      "question": "What is the primary benefit of using Infrastructure as Code (IaC) tools like AWS CloudFormation or AWS CDK for deploying applications?",
      "options": [
        "Reduced development time",
        "Manual error reduction and repeatable deployments",
        "Increased application performance",
        "Elimination of all security concerns"
      ],
      "correctAnswer": "Manual error reduction and repeatable deployments"
    },
    {
      "id": 292,
      "category": "aws-dva",
      "difficulty": "Medium",
      "question": "Which AWS service is a fully managed graph database service?",
      "options": [
        "Amazon DynamoDB",
        "Amazon Neptune",
        "Amazon DocumentDB",
        "Amazon Elasticsearch Service"
      ],
      "correctAnswer": "Amazon Neptune"
    },
    {
      "id": 293,
      "category": "aws-dva",
      "difficulty": "Hard",
      "question": "You have a distributed system where different microservices need to react to events occurring in other services. You need a highly scalable event bus that can route events from publishers to subscribers. Which AWS service is best suited for this requirement?",
      "options": [
        "Amazon SQS",
        "Amazon SNS",
        "Amazon Kinesis Data Streams",
        "Amazon EventBridge"
      ],
      "correctAnswer": "Amazon EventBridge"
    },
    {
      "id": 294,
      "category": "aws-dva",
      "difficulty": "Hard",
      "question": "Your application experiences intermittent performance issues due to high traffic. You need a solution that can automatically scale based on demand and is cost-effective. Which AWS service would you consider for automatically scaling your compute resources?",
      "options": [
        "AWS Lambda",
        "Amazon EC2 Auto Scaling",
        "AWS Fargate",
        "Amazon Elastic Beanstalk"
      ],
      "correctAnswer": "Amazon EC2 Auto Scaling"
    },
    {
      "id": 295,
      "category": "aws-dva",
      "difficulty": "Hard",
      "question": "You are developing a backend for a mobile application that requires real-time data synchronization and offline support. Which AWS service is designed to provide these capabilities for mobile and web applications?",
      "options": [
        "AWS Amplify",
        "Amazon API Gateway",
        "AWS AppSync",
        "Amazon Cognito"
      ],
      "correctAnswer": "AWS AppSync"
    },
    {
      "id": 296,
      "category": "aws-dva",
      "difficulty": "Hard",
      "question": "A developer is building an application that needs to store a large amount of unstructured data, such as images and videos, and serve them to users over the web with low latency. What is the most cost-effective and scalable AWS service for this use case?",
      "options": [
        "Amazon EBS",
        "Amazon Instance Store",
        "Amazon S3",
        "Amazon EFS"
      ],
      "correctAnswer": "Amazon S3"
    },
    {
      "id": 297,
      "category": "aws-dva",
      "difficulty": "Hard",
      "question": "Your application needs to authenticate and authorize users for access to your AWS resources. You want to use a managed service for user management, authentication, and authorization for web and mobile apps. Which AWS service should you use?",
      "options": [
        "AWS IAM",
        "Amazon Cognito",
        "AWS Directory Service",
        "AWS SSO"
      ],
      "correctAnswer": "Amazon Cognito"
    },
    {
      "id": 298,
      "category": "aws-dva",
      "difficulty": "Hard",
      "question": "You are designing a system that involves multiple Lambda functions that need to communicate and pass data between each other in a specific order. Which AWS service can orchestrate these workflows and manage state transitions?",
      "options": [
        "Amazon SQS",
        "Amazon SNS",
        "AWS Step Functions",
        "Amazon EventBridge"
      ],
      "correctAnswer": "AWS Step Functions"
    },
    {
      "id": 299,
      "category": "aws-dva",
      "difficulty": "Hard",
      "question": "When deploying a containerized application using AWS Elastic Container Service (ECS), you need to manage the underlying compute infrastructure. Which option provides a serverless compute engine for containers, abstracting away the need to manage EC2 instances?",
      "options": [
        "Amazon EC2 launch type",
        "AWS Fargate launch type",
        "Amazon EKS",
        "AWS Batch"
      ],
      "correctAnswer": "AWS Fargate launch type"
    },
    {
      "id": 300,
      "category": "aws-dva",
      "difficulty": "Hard",
      "question": "You need to implement caching for frequently accessed data to improve application performance. You have decided to use an in-memory data store. Which AWS service offers a fully managed, in-memory cache solution that supports Memcached and Redis?",
      "options": [
        "Amazon DynamoDB Accelerator (DAX)",
        "Amazon RDS",
        "Amazon ElastiCache",
        "Amazon OpenSearch Service"
      ],
      "correctAnswer": "Amazon ElastiCache"
    },
    {
      "id": 301,
      "category": "aws-soa",
      "difficulty": "Easy",
      "question": "Which AWS service can be used to monitor resource utilization and activity within your AWS account?",
      "options": [
        "AWS CloudFormation",
        "AWS CloudWatch",
        "AWS Systems Manager",
        "AWS Config"
      ],
      "correctAnswer": "AWS CloudWatch"
    },
    {
      "id": 302,
      "category": "aws-soa",
      "difficulty": "Easy",
      "question": "What is the primary purpose of an Elastic Load Balancer (ELB)?",
      "options": [
        "To encrypt data in transit",
        "To automatically scale EC2 instances",
        "To distribute incoming application traffic across multiple targets",
        "To manage access control to AWS resources"
      ],
      "correctAnswer": "To distribute incoming application traffic across multiple targets"
    },
    {
      "id": 303,
      "category": "aws-soa",
      "difficulty": "Easy",
      "question": "Which AWS service provides a fully managed relational database service?",
      "options": [
        "Amazon DynamoDB",
        "Amazon RDS",
        "Amazon ElastiCache",
        "Amazon Redshift"
      ],
      "correctAnswer": "Amazon RDS"
    },
    {
      "id": 304,
      "category": "aws-soa",
      "difficulty": "Easy",
      "question": "What is the default VPC behavior when you launch an EC2 instance without specifying a subnet?",
      "options": [
        "It will be launched in the default subnet of the default VPC in the region",
        "It will fail to launch",
        "It will be launched in a newly created VPC",
        "It will be launched in the default subnet of the default VPC in the availability zone"
      ],
      "correctAnswer": "It will be launched in the default subnet of the default VPC in the region"
    },
    {
      "id": 305,
      "category": "aws-soa",
      "difficulty": "Easy",
      "question": "Which AWS Identity and Access Management (IAM) entity represents a user or service that can make requests to AWS services?",
      "options": [
        "IAM Role",
        "IAM Policy",
        "IAM Group",
        "IAM User"
      ],
      "correctAnswer": "IAM User"
    },
    {
      "id": 306,
      "category": "aws-soa",
      "difficulty": "Easy",
      "question": "What is the purpose of an Amazon S3 bucket policy?",
      "options": [
        "To control access to S3 objects at the bucket level",
        "To encrypt data stored in S3",
        "To define versioning for S3 objects",
        "To set lifecycle rules for S3 objects"
      ],
      "correctAnswer": "To control access to S3 objects at the bucket level"
    },
    {
      "id": 307,
      "category": "aws-soa",
      "difficulty": "Easy",
      "question": "Which AWS service is used for scalable object storage?",
      "options": [
        "Amazon EBS",
        "Amazon EFS",
        "Amazon Glacier",
        "Amazon S3"
      ],
      "correctAnswer": "Amazon S3"
    },
    {
      "id": 308,
      "category": "aws-soa",
      "difficulty": "Easy",
      "question": "What does the `aws configure` command primarily do?",
      "options": [
        "It sets up a new VPC",
        "It configures IAM user credentials and default region",
        "It launches an EC2 instance",
        "It creates an S3 bucket"
      ],
      "correctAnswer": "It configures IAM user credentials and default region"
    },
    {
      "id": 309,
      "category": "aws-soa",
      "difficulty": "Medium",
      "question": "You have an EC2 instance that needs to access an S3 bucket without hardcoding access keys. Which IAM mechanism should you use?",
      "options": [
        "IAM User with Access Keys",
        "IAM Role attached to the EC2 instance",
        "IAM Group with attached policies",
        "IAM Policy attached directly to the S3 bucket"
      ],
      "correctAnswer": "IAM Role attached to the EC2 instance"
    },
    {
      "id": 310,
      "category": "aws-soa",
      "difficulty": "Medium",
      "question": "Which CloudWatch metric is most important for determining if an EC2 instance is experiencing CPU-bound performance issues?",
      "options": [
        "`NetworkIn`",
        "`DiskReadOps`",
        "`CPUUtilization`",
        "`StatusCheckFailed`"
      ],
      "correctAnswer": "`CPUUtilization`"
    },
    {
      "id": 311,
      "category": "aws-soa",
      "difficulty": "Medium",
      "question": "You need to host a highly available web application. Which ELB type is generally recommended for HTTP/HTTPS traffic?",
      "options": [
        "Classic Load Balancer",
        "Network Load Balancer",
        "Gateway Load Balancer",
        "Application Load Balancer"
      ],
      "correctAnswer": "Application Load Balancer"
    },
    {
      "id": 312,
      "category": "aws-soa",
      "difficulty": "Medium",
      "question": "When configuring an EBS volume, what is the primary benefit of using provisioned IOPS (io1/io2)?",
      "options": [
        "Lower cost compared to general purpose SSDs",
        "Guaranteed high I/O performance for latency-sensitive applications",
        "Automatic snapshots",
        "Increased storage capacity"
      ],
      "correctAnswer": "Guaranteed high I/O performance for latency-sensitive applications"
    },
    {
      "id": 313,
      "category": "aws-soa",
      "difficulty": "Medium",
      "question": "What is the purpose of an AWS Systems Manager Parameter Store?",
      "options": [
        "To store and manage application configuration data and secrets",
        "To schedule automated patching of EC2 instances",
        "To monitor application performance",
        "To provision AWS infrastructure"
      ],
      "correctAnswer": "To store and manage application configuration data and secrets"
    },
    {
      "id": 314,
      "category": "aws-soa",
      "difficulty": "Medium",
      "question": "You are designing a multi-tier web application. Which service can be used to manage the order and dependencies of infrastructure provisioning?",
      "options": [
        "AWS CloudFormation",
        "AWS Elastic Beanstalk",
        "AWS OpsWorks",
        "AWS CodePipeline"
      ],
      "correctAnswer": "AWS CloudFormation"
    },
    {
      "id": 315,
      "category": "aws-soa",
      "difficulty": "Medium",
      "question": "What is the primary function of an AWS Auto Scaling Group?",
      "options": [
        "To automatically launch EC2 instances based on demand",
        "To automatically terminate EC2 instances during low demand",
        "To automatically adjust the number of EC2 instances in response to defined policies",
        "To automatically distribute traffic across EC2 instances"
      ],
      "correctAnswer": "To automatically adjust the number of EC2 instances in response to defined policies"
    },
    {
      "id": 316,
      "category": "aws-soa",
      "difficulty": "Medium",
      "question": "You need to store infrequently accessed data with low retrieval cost. Which S3 storage class is most suitable?",
      "options": [
        "S3 Standard",
        "S3 Intelligent-Tiering",
        "S3 Glacier Deep Archive",
        "S3 One Zone-IA"
      ],
      "correctAnswer": "S3 Glacier Deep Archive"
    },
    {
      "id": 317,
      "category": "aws-soa",
      "difficulty": "Medium",
      "question": "Which AWS service provides a scalable, fully managed caching service for databases and applications?",
      "options": [
        "Amazon DynamoDB",
        "Amazon RDS",
        "Amazon ElastiCache",
        "Amazon Redshift"
      ],
      "correctAnswer": "Amazon ElastiCache"
    },
    {
      "id": 318,
      "category": "aws-soa",
      "difficulty": "Hard",
      "question": "You are experiencing intermittent connectivity issues between your on-premises network and your AWS VPC. Which troubleshooting steps would you prioritize?",
      "options": [
        "Checking EC2 instance CPU utilization and memory usage",
        "Reviewing AWS CloudTrail logs for API call anomalies",
        "Examining AWS Direct Connect or VPN connection metrics and logs, and VPC flow logs",
        "Analyzing S3 bucket access logs for unusual patterns"
      ],
      "correctAnswer": "Examining AWS Direct Connect or VPN connection metrics and logs, and VPC flow logs"
    },
    {
      "id": 319,
      "category": "aws-soa",
      "difficulty": "Hard",
      "question": "Your application is experiencing slow response times. You suspect it's due to inefficient database queries. Which AWS tools would you use to diagnose and resolve this?",
      "options": [
        "AWS CloudWatch Logs and AWS X-Ray",
        "Amazon RDS Performance Insights and database-specific query analysis tools",
        "AWS Systems Manager Run Command and AWS Config",
        "Amazon SQS and AWS Lambda metrics"
      ],
      "correctAnswer": "Amazon RDS Performance Insights and database-specific query analysis tools"
    },
    {
      "id": 320,
      "category": "aws-soa",
      "difficulty": "Hard",
      "question": "You need to implement a disaster recovery strategy for your critical on-premises application. Which AWS services can you leverage for this purpose?",
      "options": [
        "Amazon S3 and Amazon Glacier",
        "AWS Direct Connect and Amazon VPC",
        "AWS Elastic Disaster Recovery (DRS) and Amazon EC2",
        "AWS CodeDeploy and AWS Elastic Beanstalk"
      ],
      "correctAnswer": "AWS Elastic Disaster Recovery (DRS) and Amazon EC2"
    },
    {
      "id": 321,
      "category": "aws-soa",
      "difficulty": "Hard",
      "question": "You have a large dataset in S3 that needs to be processed by an analytical engine. You want to optimize for query performance and cost. Which AWS service is best suited for this task?",
      "options": [
        "Amazon EC2 with a large instance type",
        "AWS Lambda for serverless processing",
        "Amazon EMR (Elastic MapReduce) or Amazon Athena",
        "Amazon RDS for analytical queries"
      ],
      "correctAnswer": "Amazon EMR (Elastic MapReduce) or Amazon Athena"
    },
    {
      "id": 322,
      "category": "aws-soa",
      "difficulty": "Hard",
      "question": "Your organization requires strict compliance with data residency regulations. How can you ensure your data resides within a specific geographic region?",
      "options": [
        "Using S3 with server-side encryption enabled",
        "Deploying resources only in the desired AWS region and configuring services to use that region exclusively",
        "Leveraging AWS Snowball Edge for data transfer",
        "Implementing a multi-region ELB setup"
      ],
      "correctAnswer": "Deploying resources only in the desired AWS region and configuring services to use that region exclusively"
    },
    {
      "id": 323,
      "category": "aws-soa",
      "difficulty": "Hard",
      "question": "You are troubleshooting a situation where users are reporting slow application load times. You suspect network latency. Which AWS tools would be most effective in diagnosing this issue?",
      "options": [
        "AWS CloudWatch metrics for EC2 instances and ELB",
        "AWS X-Ray for tracing requests and identifying bottlenecks",
        "AWS VPC Flow Logs, traceroute, and ping from EC2 instances to target endpoints",
        "AWS Systems Manager Session Manager for remote access"
      ],
      "correctAnswer": "AWS VPC Flow Logs, traceroute, and ping from EC2 instances to target endpoints"
    },
    {
      "id": 324,
      "category": "aws-soa",
      "difficulty": "Hard",
      "question": "You need to implement a secure and scalable way to manage secrets for your applications deployed on EC2. Which AWS service is designed for this purpose?",
      "options": [
        "AWS Secrets Manager",
        "AWS Systems Manager Parameter Store (SecureString)",
        "Amazon S3 with encryption",
        "IAM Policies"
      ],
      "correctAnswer": "AWS Secrets Manager"
    },
    {
      "id": 325,
      "category": "aws-soa",
      "difficulty": "Hard",
      "question": "Your company is migrating a legacy monolithic application to AWS. What is a recommended approach to ensure a smooth migration with minimal downtime?",
      "options": [
        "Lift-and-shift the entire application as-is without any modifications",
        "Decompose the monolith into microservices before migration",
        "Gradually migrate components of the monolith using techniques like the strangler fig pattern, coupled with robust deployment and rollback strategies",
        "Migrate to a managed database service without considering application changes"
      ],
      "correctAnswer": "Gradually migrate components of the monolith using techniques like the strangler fig pattern, coupled with robust deployment and rollback strategies"
    },
    {
      "id": 326,
      "category": "aws-sap",
      "difficulty": "Easy",
      "question": "A company is migrating a monolithic application to AWS. The application has a stateful component that requires a shared file system for data persistence. Which AWS service is the most suitable for providing a managed, scalable, and highly available shared file system?",
      "options": [
        "Amazon S3",
        "Amazon EBS",
        "Amazon EFS",
        "AWS Storage Gateway"
      ],
      "correctAnswer": "Amazon EFS"
    },
    {
      "id": 327,
      "category": "aws-sap",
      "difficulty": "Easy",
      "question": "Which AWS service is primarily used for managed relational database services?",
      "options": [
        "Amazon DynamoDB",
        "Amazon RDS",
        "Amazon ElastiCache",
        "Amazon DocumentDB"
      ],
      "correctAnswer": "Amazon RDS"
    },
    {
      "id": 328,
      "category": "aws-sap",
      "difficulty": "Easy",
      "question": "What is the primary purpose of an AWS VPC?",
      "options": [
        "To provide a global content delivery network",
        "To provision virtual servers in the cloud",
        "To create a logically isolated section of the AWS Cloud",
        "To manage serverless compute services"
      ],
      "correctAnswer": "To create a logically isolated section of the AWS Cloud"
    },
    {
      "id": 329,
      "category": "aws-sap",
      "difficulty": "Easy",
      "question": "Which AWS service allows you to run code without provisioning or managing servers?",
      "options": [
        "Amazon EC2",
        "AWS Elastic Beanstalk",
        "AWS Lambda",
        "Amazon ECS"
      ],
      "correctAnswer": "AWS Lambda"
    },
    {
      "id": 330,
      "category": "aws-sap",
      "difficulty": "Easy",
      "question": "Which of the following is a primary benefit of using Auto Scaling Groups for EC2 instances?",
      "options": [
        "To increase the cost of your infrastructure",
        "To automatically adjust the number of compute resources based on demand",
        "To provision long-term storage for applications",
        "To manage global IP addresses"
      ],
      "correctAnswer": "To automatically adjust the number of compute resources based on demand"
    },
    {
      "id": 331,
      "category": "aws-sap",
      "difficulty": "Easy",
      "question": "What is the main function of an AWS Load Balancer?",
      "options": [
        "To provide persistent block storage for EC2 instances",
        "To distribute incoming application traffic across multiple targets",
        "To encrypt data at rest",
        "To manage DNS resolution"
      ],
      "correctAnswer": "To distribute incoming application traffic across multiple targets"
    },
    {
      "id": 332,
      "category": "aws-sap",
      "difficulty": "Easy",
      "question": "Which AWS service offers a fully managed, high-performance key-value store service?",
      "options": [
        "Amazon Aurora",
        "Amazon Redshift",
        "Amazon DynamoDB",
        "Amazon Neptune"
      ],
      "correctAnswer": "Amazon DynamoDB"
    },
    {
      "id": 333,
      "category": "aws-sap",
      "difficulty": "Easy",
      "question": "What is the primary purpose of AWS Identity and Access Management (IAM)?",
      "options": [
        "To provision EC2 instances",
        "To manage billing and cost optimization",
        "To securely control access to AWS services and resources",
        "To monitor application performance"
      ],
      "correctAnswer": "To securely control access to AWS services and resources"
    },
    {
      "id": 334,
      "category": "aws-sap",
      "difficulty": "Medium",
      "question": "A company needs to design a highly available and fault-tolerant web application that can handle unpredictable traffic spikes. The application consists of a web tier and an application tier. Which combination of AWS services would best meet these requirements?",
      "options": [
        "Single EC2 instance with a static IP, and Amazon RDS",
        "Multiple EC2 instances in a single Availability Zone behind an Application Load Balancer, and Amazon ElastiCache",
        "Multiple EC2 instances across multiple Availability Zones behind an Application Load Balancer, with Auto Scaling for both tiers, and Amazon RDS",
        "AWS Lambda for the web tier and a single EC2 instance for the application tier"
      ],
      "correctAnswer": "Multiple EC2 instances across multiple Availability Zones behind an Application Load Balancer, with Auto Scaling for both tiers, and Amazon RDS"
    },
    {
      "id": 335,
      "category": "aws-sap",
      "difficulty": "Medium",
      "question": "A financial services company is building a new application that requires strict compliance with data residency regulations. They need to ensure that all data is stored within a specific AWS region. How can they achieve this with a multi-region deployment strategy?",
      "options": [
        "Use Amazon S3 Cross-Region Replication to copy data to all available regions.",
        "Configure their application to explicitly write data to resources within the required region and avoid cross-region services.",
        "Utilize AWS Global Accelerator to route traffic to the nearest region.",
        "Deploy their application in a single region and rely on AWS to automatically move data if needed."
      ],
      "correctAnswer": "Configure their application to explicitly write data to resources within the required region and avoid cross-region services."
    },
    {
      "id": 336,
      "category": "aws-sap",
      "difficulty": "Medium",
      "question": "You are designing a system that needs to ingest large volumes of streaming data from various sources and process it in real-time. Which AWS services are most suitable for this scenario?",
      "options": [
        "Amazon S3 and Amazon EC2",
        "Amazon Kinesis Data Streams and AWS Lambda",
        "Amazon RDS and AWS Elastic Beanstalk",
        "Amazon DynamoDB and Amazon CloudFront"
      ],
      "correctAnswer": "Amazon Kinesis Data Streams and AWS Lambda"
    },
    {
      "id": 337,
      "category": "aws-sap",
      "difficulty": "Medium",
      "question": "A company has a large data warehouse on-premises that they want to migrate to AWS. The data warehouse contains petabytes of data and requires complex analytical queries. Which AWS service is the most cost-effective and scalable solution for this requirement?",
      "options": [
        "Amazon DynamoDB",
        "Amazon RDS",
        "Amazon Redshift",
        "Amazon OpenSearch Service"
      ],
      "correctAnswer": "Amazon Redshift"
    },
    {
      "id": 338,
      "category": "aws-sap",
      "difficulty": "Medium",
      "question": "You need to implement a disaster recovery solution for your on-premises applications. The solution should allow for quick recovery with minimal data loss. Which AWS service can be used to replicate your on-premises servers to AWS?",
      "options": [
        "AWS Data Pipeline",
        "AWS Storage Gateway",
        "AWS Server Migration Service (SMS)",
        "Amazon SQS"
      ],
      "correctAnswer": "AWS Server Migration Service (SMS)"
    },
    {
      "id": 339,
      "category": "aws-sap",
      "difficulty": "Medium",
      "question": "A company wants to implement a hybrid cloud solution, connecting their on-premises data center to their AWS environment. They require a secure and dedicated network connection. Which AWS service should they use?",
      "options": [
        "AWS VPN",
        "Amazon CloudFront",
        "AWS Direct Connect",
        "AWS Transit Gateway"
      ],
      "correctAnswer": "AWS Direct Connect"
    },
    {
      "id": 340,
      "category": "aws-sap",
      "difficulty": "Medium",
      "question": "You are designing a microservices architecture on AWS. Which orchestration service would be most appropriate for managing and scaling containers?",
      "options": [
        "AWS Lambda",
        "Amazon EC2",
        "Amazon ECS or Amazon EKS",
        "AWS Elastic Beanstalk"
      ],
      "correctAnswer": "Amazon ECS or Amazon EKS"
    },
    {
      "id": 341,
      "category": "aws-sap",
      "difficulty": "Medium",
      "question": "A critical application experiences intermittent performance degradation. You need to identify the root cause of the performance issues, which could be in the application code, the underlying infrastructure, or network latency. Which AWS service can provide distributed tracing and request flow analysis?",
      "options": [
        "Amazon CloudWatch Logs",
        "AWS X-Ray",
        "Amazon S3 Access Logs",
        "AWS Config"
      ],
      "correctAnswer": "AWS X-Ray"
    },
    {
      "id": 342,
      "category": "aws-sap",
      "difficulty": "Medium",
      "question": "You are migrating a legacy application that uses a specific type of Oracle database. You want to migrate to a managed database service on AWS that is compatible with Oracle. Which AWS service should you choose?",
      "options": [
        "Amazon Aurora",
        "Amazon RDS for Oracle",
        "Amazon DynamoDB",
        "Amazon Redshift"
      ],
      "correctAnswer": "Amazon RDS for Oracle"
    },
    {
      "id": 343,
      "category": "aws-sap",
      "difficulty": "Hard",
      "question": "A global e-commerce company needs to provide a consistent and fast user experience for its customers worldwide. The company serves dynamic content and static assets. Which AWS services should be used to optimize for latency and availability?",
      "options": [
        "Amazon EC2 in one region with a single Application Load Balancer",
        "Amazon S3 with versioning enabled",
        "Amazon CloudFront with an Application Load Balancer as an origin and Amazon DynamoDB for user session data",
        "AWS Global Accelerator with Amazon EC2 instances in multiple regions and Amazon RDS"
      ],
      "correctAnswer": "Amazon CloudFront with an Application Load Balancer as an origin and Amazon DynamoDB for user session data"
    },
    {
      "id": 344,
      "category": "aws-sap",
      "difficulty": "Hard",
      "question": "Your organization is planning to deploy a highly sensitive application on AWS that requires fine-grained control over network traffic to and from your VPC. You need to implement a multi-tiered architecture with strict access controls between tiers. Which combination of AWS services provides the most robust security and network isolation?",
      "options": [
        "Public subnets with Security Groups",
        "Private subnets with NACLs and Security Groups, and an Application Load Balancer",
        "Public subnets with Network ACLs and AWS WAF",
        "Private subnets with Security Groups and a NAT Gateway"
      ],
      "correctAnswer": "Private subnets with NACLs and Security Groups, and an Application Load Balancer"
    },
    {
      "id": 345,
      "category": "aws-sap",
      "difficulty": "Hard",
      "question": "A company is developing an IoT application that collects data from millions of devices globally. The data needs to be ingested, processed, and stored efficiently. They require a solution that can handle high throughput and scale to accommodate future growth. Which AWS services would be most appropriate for this architecture?",
      "options": [
        "AWS IoT Core, Amazon Kinesis Data Firehose, and Amazon S3",
        "Amazon EC2 instances with Kafka and Amazon RDS",
        "AWS Lambda and Amazon DynamoDB",
        "Amazon CloudWatch Logs and Amazon Elasticsearch Service"
      ],
      "correctAnswer": "AWS IoT Core, Amazon Kinesis Data Firehose, and Amazon S3"
    },
    {
      "id": 346,
      "category": "aws-sap",
      "difficulty": "Hard",
      "question": "You need to design a solution for a customer that requires continuous data synchronization between an on-premises SQL Server database and an Amazon RDS PostgreSQL database. The synchronization should be near real-time with minimal downtime. Which AWS service can facilitate this complex migration and ongoing synchronization?",
      "options": [
        "AWS Data Pipeline with custom scripts",
        "AWS Database Migration Service (DMS) with Change Data Capture (CDC)",
        "AWS Storage Gateway with file synchronization",
        "Amazon S3 Batch Operations with ETL jobs"
      ],
      "correctAnswer": "AWS Database Migration Service (DMS) with Change Data Capture (CDC)"
    },
    {
      "id": 347,
      "category": "aws-sap",
      "difficulty": "Hard",
      "question": "A company is concerned about the cost of its AWS infrastructure. They have many idle EC2 instances and underutilized RDS instances. They want to implement a cost optimization strategy that involves identifying and recommending actions to reduce spending. Which AWS service is designed for this purpose?",
      "options": [
        "AWS Trusted Advisor",
        "AWS Cost Explorer",
        "AWS Budgets",
        "AWS Compute Optimizer"
      ],
      "correctAnswer": "AWS Compute Optimizer"
    },
    {
      "id": 348,
      "category": "aws-sap",
      "difficulty": "Hard",
      "question": "You are designing a disaster recovery strategy for a critical application that uses a custom-built database. The RPO (Recovery Point Objective) is very low, and the RTO (Recovery Time Objective) needs to be minimized. The application is deployed across multiple Availability Zones. Which disaster recovery approach offers the lowest RPO and RTO?",
      "options": [
        "Backup and Restore",
        "Pilot Light",
        "Warm Standby",
        "Multi-Site Active/Active"
      ],
      "correctAnswer": "Multi-Site Active/Active"
    },
    {
      "id": 349,
      "category": "aws-sap",
      "difficulty": "Hard",
      "question": "A company needs to build a highly scalable and secure API gateway to manage access to various microservices. The API gateway should support request throttling, caching, and authentication. Which AWS service is best suited for this requirement?",
      "options": [
        "AWS Elastic Load Balancing",
        "Amazon API Gateway",
        "AWS AppSync",
        "Amazon CloudFront"
      ],
      "correctAnswer": "Amazon API Gateway"
    },
    {
      "id": 350,
      "category": "aws-sap",
      "difficulty": "Hard",
      "question": "You are tasked with designing a secure, multi-account AWS environment for a large enterprise. The organization needs centralized management of security policies, compliance, and resource provisioning. Which AWS services are essential for achieving this goal?",
      "options": [
        "AWS Organizations, AWS Service Catalog, and AWS Config",
        "AWS CloudFormation and AWS Lambda",
        "Amazon VPC and Amazon Route 53",
        "AWS Identity and Access Management (IAM) and Amazon CloudWatch"
      ],
      "correctAnswer": "AWS Organizations, AWS Service Catalog, and AWS Config"
    },
    {
      "id": 351,
      "category": "aws-dop",
      "difficulty": "Easy",
      "question": "Which AWS service is primarily used for managing and deploying containerized applications?",
      "options": [
        "AWS Lambda",
        "Amazon EC2",
        "Amazon Elastic Kubernetes Service (EKS)",
        "AWS Step Functions"
      ],
      "correctAnswer": "Amazon Elastic Kubernetes Service (EKS)"
    },
    {
      "id": 352,
      "category": "aws-dop",
      "difficulty": "Easy",
      "question": "What is the purpose of AWS CodePipeline?",
      "options": [
        "To provision and manage AWS infrastructure",
        "To automate the build, test, and deploy phases of your release process",
        "To monitor application performance and logs",
        "To store and retrieve data from databases"
      ],
      "correctAnswer": "To automate the build, test, and deploy phases of your release process"
    },
    {
      "id": 353,
      "category": "aws-dop",
      "difficulty": "Easy",
      "question": "Which AWS service provides a fully managed CI/CD service that enables you to rapidly release software?",
      "options": [
        "AWS CodeCommit",
        "AWS CodeBuild",
        "AWS CodeDeploy",
        "AWS CodePipeline"
      ],
      "correctAnswer": "AWS CodePipeline"
    },
    {
      "id": 354,
      "category": "aws-dop",
      "difficulty": "Easy",
      "question": "What is the primary function of AWS CodeBuild?",
      "options": [
        "To store source code",
        "To compile source code, run tests, and produce software packages",
        "To deploy applications to various compute services",
        "To orchestrate CI/CD workflows"
      ],
      "correctAnswer": "To compile source code, run tests, and produce software packages"
    },
    {
      "id": 355,
      "category": "aws-dop",
      "difficulty": "Easy",
      "question": "Which AWS service is used for version control and hosting Git repositories?",
      "options": [
        "AWS S3",
        "AWS CodeCommit",
        "AWS CloudFormation",
        "AWS Systems Manager"
      ],
      "correctAnswer": "AWS CodeCommit"
    },
    {
      "id": 356,
      "category": "aws-dop",
      "difficulty": "Easy",
      "question": "What is the purpose of AWS CloudFormation?",
      "options": [
        "To monitor application logs",
        "To manage containerized applications",
        "To model and provision AWS infrastructure resources",
        "To manage secrets and sensitive data"
      ],
      "correctAnswer": "To model and provision AWS infrastructure resources"
    },
    {
      "id": 357,
      "category": "aws-dop",
      "difficulty": "Easy",
      "question": "Which of the following is NOT a core component of AWS CI/CD services?",
      "options": [
        "AWS CodeCommit",
        "AWS CodeBuild",
        "AWS CodeDeploy",
        "AWS RDS"
      ],
      "correctAnswer": "AWS RDS"
    },
    {
      "id": 358,
      "category": "aws-dop",
      "difficulty": "Easy",
      "question": "What is the purpose of AWS Systems Manager Parameter Store?",
      "options": [
        "To deploy applications",
        "To store and manage configuration data and secrets",
        "To monitor application performance",
        "To manage network traffic"
      ],
      "correctAnswer": "To store and manage configuration data and secrets"
    },
    {
      "id": 359,
      "category": "aws-dop",
      "difficulty": "Medium",
      "question": "You are implementing a blue/green deployment strategy for your application running on EC2 instances. Which AWS service would you use to manage the traffic shifting between the blue and green environments?",
      "options": [
        "AWS CodeBuild",
        "AWS Elastic Load Balancing (ELB)",
        "AWS CloudFormation",
        "AWS Systems Manager"
      ],
      "correctAnswer": "AWS Elastic Load Balancing (ELB)"
    },
    {
      "id": 360,
      "category": "aws-dop",
      "difficulty": "Medium",
      "question": "Your team wants to automate the patching of their EC2 instances. Which AWS service provides capabilities for patch management?",
      "options": [
        "AWS CodePipeline",
        "AWS Systems Manager",
        "AWS CloudTrail",
        "Amazon CloudWatch"
      ],
      "correctAnswer": "AWS Systems Manager"
    },
    {
      "id": 361,
      "category": "aws-dop",
      "difficulty": "Medium",
      "question": "You need to deploy an application to a fleet of EC2 instances. AWS CodeDeploy supports several deployment types. Which type is NOT a supported deployment type by AWS CodeDeploy?",
      "options": [
        "In-place deployment",
        "Blue/green deployment",
        "Rolling deployment",
        "Canary deployment"
      ],
      "correctAnswer": "Rolling deployment"
    },
    {
      "id": 362,
      "category": "aws-dop",
      "difficulty": "Medium",
      "question": "You are migrating a monolithic application to microservices on AWS. You need a way to manage and orchestrate these microservices. Which AWS service is a managed service for container orchestration?",
      "options": [
        "Amazon S3",
        "AWS Lambda",
        "Amazon EKS",
        "Amazon RDS"
      ],
      "correctAnswer": "Amazon EKS"
    },
    {
      "id": 363,
      "category": "aws-dop",
      "difficulty": "Medium",
      "question": "You are setting up an automated pipeline for deploying serverless applications written in Node.js. Which AWS services would you most likely use together?",
      "options": [
        "AWS CodeCommit, AWS CodeBuild, AWS CodeDeploy, Amazon S3",
        "AWS CodeCommit, AWS CodeBuild, AWS Lambda, AWS SAM",
        "AWS CodePipeline, Amazon EC2, AWS RDS",
        "AWS CloudFormation, AWS Systems Manager"
      ],
      "correctAnswer": "AWS CodeCommit, AWS CodeBuild, AWS Lambda, AWS SAM"
    },
    {
      "id": 364,
      "category": "aws-dop",
      "difficulty": "Medium",
      "question": "You need to continuously monitor the performance and health of your AWS applications. Which AWS service is the primary service for collecting and tracking metrics, collecting and monitoring log files, and setting alarms?",
      "options": [
        "AWS CloudTrail",
        "Amazon CloudWatch",
        "AWS X-Ray",
        "AWS Config"
      ],
      "correctAnswer": "Amazon CloudWatch"
    },
    {
      "id": 365,
      "category": "aws-dop",
      "difficulty": "Medium",
      "question": "Your organization needs to implement an Infrastructure as Code (IaC) solution to manage its AWS resources. Which AWS service allows you to model and provision your AWS resources in a declarative way?",
      "options": [
        "AWS Systems Manager",
        "AWS OpsWorks",
        "AWS CloudFormation",
        "AWS Elastic Beanstalk"
      ],
      "correctAnswer": "AWS CloudFormation"
    },
    {
      "id": 366,
      "category": "aws-dop",
      "difficulty": "Medium",
      "question": "You are designing a CI/CD pipeline that needs to trigger deployments based on changes in your application's artifacts. Which AWS service is responsible for orchestrating these multi-step workflows?",
      "options": [
        "AWS CodeBuild",
        "AWS CodeDeploy",
        "AWS CodePipeline",
        "AWS Systems Manager"
      ],
      "correctAnswer": "AWS CodePipeline"
    },
    {
      "id": 367,
      "category": "aws-dop",
      "difficulty": "Hard",
      "question": "You are running a critical application on Amazon EKS and need to ensure that new deployments do not introduce regressions. You want to implement a canary deployment strategy where a small percentage of traffic is routed to the new version. Which AWS services and configurations would you use to achieve this?",
      "options": [
        "AWS CodeDeploy with blue/green deployments and manual traffic shifting.",
        "Amazon API Gateway with staged rollouts and gradual traffic shifting.",
        "AWS App Mesh with virtual nodes and weighted routing, managed by AWS CodePipeline.",
        "AWS Elastic Beanstalk with rolling deployments and health checks."
      ],
      "correctAnswer": "AWS App Mesh with virtual nodes and weighted routing, managed by AWS CodePipeline."
    },
    {
      "id": 368,
      "category": "aws-dop",
      "difficulty": "Hard",
      "question": "You have a complex application with multiple microservices that need to communicate with each other. You also need to implement advanced traffic management features like circuit breakers and retries. Which AWS service is specifically designed for managing service-to-service communication and observability in microservices architectures?",
      "options": [
        "Amazon Cognito",
        "AWS Glue",
        "AWS App Mesh",
        "AWS Step Functions"
      ],
      "correctAnswer": "AWS App Mesh"
    },
    {
      "id": 369,
      "category": "aws-dop",
      "difficulty": "Hard",
      "question": "Your organization needs to maintain strict compliance with audit requirements by tracking all API calls made to your AWS resources. Which AWS service records these API calls and provides a history of actions taken in your AWS account?",
      "options": [
        "Amazon CloudWatch",
        "AWS Config",
        "AWS CloudTrail",
        "AWS GuardDuty"
      ],
      "correctAnswer": "AWS CloudTrail"
    },
    {
      "id": 370,
      "category": "aws-dop",
      "difficulty": "Hard",
      "question": "You are deploying an application that requires sensitive configuration parameters like database credentials and API keys. You want to securely manage these secrets and inject them into your application environment without hardcoding them. Which AWS service is designed for this purpose?",
      "options": [
        "AWS S3",
        "Amazon EC2 User Data",
        "AWS Systems Manager Parameter Store (SecureString parameter type) or AWS Secrets Manager",
        "AWS CodeBuild environment variables"
      ],
      "correctAnswer": "AWS Systems Manager Parameter Store (SecureString parameter type) or AWS Secrets Manager"
    },
    {
      "id": 371,
      "category": "aws-dop",
      "difficulty": "Hard",
      "question": "You are setting up a CI/CD pipeline to deploy to Amazon ECS. You want to automate the creation and updating of your ECS services and tasks. Which AWS service would you use to define and provision your infrastructure as code?",
      "options": [
        "AWS CodeDeploy",
        "AWS Elastic Beanstalk",
        "AWS CloudFormation or AWS CDK",
        "AWS Systems Manager"
      ],
      "correctAnswer": "AWS CloudFormation or AWS CDK"
    },
    {
      "id": 372,
      "category": "aws-dop",
      "difficulty": "Hard",
      "question": "You are implementing a GitOps workflow for your Kubernetes cluster on Amazon EKS. You want to automate the deployment of your applications based on changes committed to your Git repository. Which tools and services would be most suitable for this scenario?",
      "options": [
        "AWS CodePipeline with AWS CodeBuild and manual deployment scripts.",
        "Argo CD or Flux CD integrated with Amazon EKS and your Git repository.",
        "AWS Elastic Beanstalk with Git deployment.",
        "AWS CodeDeploy for rolling updates."
      ],
      "correctAnswer": "Argo CD or Flux CD integrated with Amazon EKS and your Git repository."
    },
    {
      "id": 373,
      "category": "aws-dop",
      "difficulty": "Hard",
      "question": "You need to implement a solution for automatically scaling your applications based on predefined metrics and schedules. Which AWS services provide robust auto-scaling capabilities for various compute services?",
      "options": [
        "AWS Lambda and Amazon API Gateway",
        "AWS Auto Scaling and Amazon CloudWatch",
        "AWS Step Functions and AWS Lambda",
        "Amazon SQS and Amazon SNS"
      ],
      "correctAnswer": "AWS Auto Scaling and Amazon CloudWatch"
    },
    {
      "id": 374,
      "category": "aws-dop",
      "difficulty": "Hard",
      "question": "You are running a stateful application on EC2 instances and need to perform rolling updates while ensuring data consistency and minimal downtime. Which AWS services and strategies are most appropriate for this scenario?",
      "options": [
        "AWS CodeDeploy with in-place deployments and database replication.",
        "AWS CodeDeploy with blue/green deployments and application-level failover.",
        "AWS Systems Manager Automation documents and manual data migration.",
        "AWS Elastic Beanstalk with high availability configurations."
      ],
      "correctAnswer": "AWS CodeDeploy with blue/green deployments and application-level failover."
    },
    {
      "id": 375,
      "category": "aws-dop",
      "difficulty": "Hard",
      "question": "You are responsible for a large number of microservices deployed across multiple AWS accounts and regions. You need to implement a centralized logging and monitoring solution to aggregate logs and metrics from all these services. Which AWS services would you leverage to achieve this?",
      "options": [
        "Amazon CloudWatch Logs and Amazon CloudWatch Metrics in each account.",
        "AWS CloudTrail for all API calls.",
        "A centralized Amazon CloudWatch Logs aggregation using Kinesis Data Firehose and a central Amazon CloudWatch dashboard, potentially combined with AWS Organizations for cross-account access.",
        "AWS X-Ray for distributed tracing."
      ],
      "correctAnswer": "A centralized Amazon CloudWatch Logs aggregation using Kinesis Data Firehose and a central Amazon CloudWatch dashboard, potentially combined with AWS Organizations for cross-account access."
    }
  ]
};
