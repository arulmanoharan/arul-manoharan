
const posts = [
    {
        slug: "aws-auto-scaling",
        category: "AWS / CLOUD",
        title: "Understanding AWS Auto Scaling",
        excerpt:
            "Exploring how applications handle sudden traffic spikes using AWS Auto Scaling.",
        date: "Coming soon",
        readTime: "5 min read",
        content: [
            "AWS Auto Scaling helps applications adjust their compute capacity according to demand.",
            "When traffic increases, additional resources can be provisioned to help maintain application availability.",
            "When demand decreases, unnecessary resources can be removed to optimise costs."
        ]
    },
    {
        slug: "kubernetes-notes",
        category: "KUBERNETES",
        title: "My Kubernetes Learning Notes",
        excerpt:
            "Practical lessons from Kubernetes infrastructure, deployments and cluster management.",
        date: "Coming soon",
        readTime: "4 min read",
        content: [
            "Kubernetes is a container orchestration platform used to deploy and manage applications.",
            "Understanding pods, deployments, services and ingress is a good starting point.",
            "Monitoring and troubleshooting are equally important when operating production clusters."
        ]
    },
    {
        slug: "terraform-basics",
        category: "AUTOMATION",
        title: "Getting Started with Terraform",
        excerpt:
            "Understanding infrastructure as code and repeatable cloud deployments.",
        date: "Coming soon",
        readTime: "6 min read",
        content: [
            "Terraform is an infrastructure as code tool.",
            "It allows infrastructure to be defined and managed using configuration files.",
            "State management is an important part of working with Terraform safely."
        ]
    }
];

export default posts;
