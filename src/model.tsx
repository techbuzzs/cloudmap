import {choices,markdown,metric} from "./types";
import {csvText} from "./common";
import type {Inputs,Model} from "./types";
const data=[
 ["Compute","Compute Engine","EC2","Azure Virtual Machines","Match image, instance generation, disks, and tenancy separately."],
 ["Compute","Managed Instance Groups","EC2 Auto Scaling","Virtual Machine Scale Sets","Instance health and rollout policy settings differ."],
 ["Containers & Serverless","Google Kubernetes Engine","EKS","AKS","Managed node, identity, and networking modes differ."],
 ["Containers & Serverless","Cloud Run","App Runner / Fargate","Azure Container Apps","Compare supported event sources and concurrency before migrating."],
 ["Containers & Serverless","Cloud Run functions","Lambda","Azure Functions","Invocation, packaging, and runtime limits differ."],
 ["Databases","Cloud SQL","RDS","Azure Database for PostgreSQL / MySQL","Supported editions and high-availability topologies vary."],
 ["Databases","Spanner","Aurora / DynamoDB in selected scenarios","Azure SQL / Cosmos DB in selected scenarios","Global relational consistency has no direct drop-in mapping."],
 ["Databases","Bigtable","DynamoDB","Cosmos DB","Compare key structure, consistency and query support."],
 ["Databases","Firestore","DynamoDB / DocumentDB","Cosmos DB","Document queries, offline clients and partition limits differ."],
 ["Databases","Memorystore","ElastiCache","Azure Managed Redis","Compare engine compatibility, clustering and failover."],
 ["Analytics & Big Data","BigQuery","Redshift / Athena","Synapse Analytics / Fabric","Compute billing and storage separation vary."],
 ["Analytics & Big Data","Cloud Storage","S3","Blob Storage","Check object tiers, ACL alternatives and data location."],
 ["Analytics & Big Data","Pub/Sub","SNS + SQS / Kinesis","Service Bus / Event Hubs","Pick by message routing, retention, replay and ordering needs."],
 ["Analytics & Big Data","Dataflow","Managed Service for Apache Flink","Stream Analytics","Portability depends on the runner and programming model."],
 ["Analytics & Big Data","Dataproc","EMR","Azure HDInsight","Check managed Spark deployment models and versions."],
 ["AI/ML","Vertex AI","SageMaker AI","Azure Machine Learning","Compare training, model registry, and endpoint options."],
 ["Networking","VPC","Amazon VPC","Azure Virtual Network","Google VPCs are global with regional subnets. AWS VPCs and Azure VNets are regional."],
 ["Networking","Cloud DNS","Route 53","Azure DNS","Private zones, DNS peering, and routing controls differ."],
 ["Networking","Cloud CDN","CloudFront","Azure Front Door","Validate origin protocol, signed URL handling, and caching rules."],
 ["Networking","Cloud NAT","NAT Gateway","Azure NAT Gateway","Availability domains and egress controls differ."],
 ["Security & IAM","IAM","AWS IAM","Azure RBAC","Role inheritance and workload identity are distinct."],
 ["Security & IAM","Cloud KMS","AWS KMS","Azure Key Vault keys","Cross-account access and key lifecycle differ."],
 ["Security & IAM","Secret Manager","Secrets Manager","Azure Key Vault secrets","Compare version labels, rotation and workload access."],
 ["DevOps","Cloud Build","CodeBuild","Azure Pipelines","Build identities and artifact integrations vary."],
 ["DevOps","Artifact Registry","Elastic Container Registry","Azure Container Registry","Package types, retention and regional replication vary."],
 ["DevOps","Cloud Monitoring","CloudWatch","Azure Monitor","Metric namespaces, queries, and alerting semantics differ."]
];
function score(item:string,word:string){const key=item.toLowerCase();if(key.includes(word))return true;let offset=0;for(const c of word){offset=key.indexOf(c,offset)+1;if(!offset)return false;}return word.length>=3;}
const headers=["Category","Google Cloud","AWS","Azure","Architectural notes"];
function Stars({inputs,update}:{inputs:Inputs;update:(next:Inputs)=>void}){
 const selected=JSON.parse(inputs.stars) as string[];
 return <section className="bench-label"><h3>Comparison stack</h3><div className="bench-chips">{data.filter(row=>!inputs.search||inputs.search.toLowerCase().trim().split(/\s+/).every(word=>score(row.join(" "),word))).map(row=><button className="button-outline" type="button" key={row[1]} aria-pressed={selected.includes(row[1])} onClick={()=>update({...inputs,stars:JSON.stringify(selected.includes(row[1])?selected.filter(x=>x!==row[1]):[...selected,row[1]])})}>{selected.includes(row[1])?"★ ":"☆ "}{row[1]}</button>)}</div></section>;
}
export const model:Model={initial:{category:"All",search:"",stars:"[]",format:"Markdown"},autoSave:true,extra:Stars,
 fields:[{key:"search",label:"Search GCP, AWS, or Azure"},{key:"category",label:"Category",kind:"select",options:choices(["All",...new Set(data.map(row=>row[0]))])},{key:"format",label:"Stack export",kind:"select",options:choices(["Markdown","CSV"])}],
 run(v){const selected=JSON.parse(v.stars) as string[],query=v.search.toLowerCase().trim().split(/\s+/).filter(Boolean);
 const rows=data.filter(row=>(v.category==="All"||row[0]===v.category)&&query.every(word=>score(row.join(" "),word)));
 const starred=data.filter(row=>selected.includes(row[1])),text=v.format==="CSV"?csvText([headers,...starred]):markdown(starred,headers);
 return{metrics:[metric("Matching services",rows.length),metric("Starred services",starred.length)],table:{headers,rows},text,copyLabel:"Copy starred stack",filename:v.format==="CSV"?"cloud-stack.csv":"cloud-stack.md",view:<a href="https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison" target="_blank" rel="noreferrer">Google Cloud’s comparison reference</a>,caption:"These map similar capabilities. Compare requirements, service limits, and current vendor documentation before choosing a migration target."};}
};
