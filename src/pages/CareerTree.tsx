import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, ChevronDown, Briefcase, GraduationCap, TreePine } from "lucide-react";
import * as d3 from "d3";
import PathwayCard, { PathwayDetails } from "@/components/PathwayCard";
import { btechBranchDetails, nodeDetails } from "@/lib/pathwayData";

interface CareerNode {
  id: string;
  name: string;
  type: 'class' | 'stream' | 'degree' | 'specialization' | 'career';
  children?: CareerNode[];
  salary?: string;
  growth?: string;
  description?: string;
}

const D3CareerTree = ({ onLeafSelect }: { onLeafSelect: (details: PathwayDetails) => void }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const treeData = {
      name: "Career Paths",
      children: [
        {
          name: "Arts & Humanities",
          children: [
            {
              name: "B.A.",
              children: [
                { name: "History" },
                { name: "Psychology" },
                { name: "Sociology" },
                { name: "Political Science" },
                { name: "English Literature" },
                { name: "Philosophy" },
                { name: "Economics" },
                { name: "Fine Arts" },
                { name: "Geography" }
              ]
            },
            {
              name: "BFA",
              children: [
                { name: "Applied Arts" },
                { name: "Painting" },
                { name: "Sculpture" },
                { name: "Performing Arts" }
              ]
            },
            {
              name: "Other Arts Degrees",
              children: [
                { name: "Liberal Arts" },
                { name: "Human Development" }
              ]
            }
          ]
        },
        {
          name: "Science",
          children: [
            {
              name: "B.Sc.",
              children: [
                { name: "Physics" },
                { name: "Chemistry" },
                { name: "Mathematics" },
                { name: "Biology" },
                { name: "Computer Science" }
              ]
            },
            {
              name: "BCA",
              children: [
                { name: "Software Development" },
                { name: "Data Science" },
                { name: "Cyber Security" }
              ]
            },
            {
              name: "Other Science Degrees",
              children: [
                { name: "Environmental Science" },
                { name: "Biotechnology" }
              ]
            }
          ]
        },
        {
          name: "Commerce",
          children: [
            {
              name: "B.Com.",
              children: [
                { name: "Accounting" },
                { name: "Finance" },
                { name: "Marketing" },
                { name: "Economics" }
              ]
            },
            {
              name: "BBA",
              children: [
                { name: "Human Resource Management" },
                { name: "Business Analytics" },
                { name: "International Business" }
              ]
            },
            {
              name: "Other Commerce Degrees",
              children: [
                { name: "Banking" },
                { name: "Insurance" }
              ]
            }
          ]
        },
        {
          name: "Engineering",
          children: [
            {
              name: "B.Tech",
              children: [
                { name: "Computer Science" },
                { name: "Mechanical" },
                { name: "Civil" },
                { name: "Electrical" },
                { name: "Electronics" }
              ]
            },
            {
              name: "Integrated Programs",
              children: [
                { name: "M.Tech Dual Degree" },
                { name: "B.Tech + MBA" }
              ]
            },
            {
              name: "Other Engineering Paths",
              children: [{ name: "Diploma Engineering" }]
            }
          ]
        },
        {
          name: "Medical",
          children: [
            {
              name: "MBBS",
              children: [
                { name: "General Medicine" },
                { name: "Pediatrics" },
                { name: "Surgery" },
                { name: "Psychiatry" }
              ]
            },
            {
              name: "BDS",
              children: [
                { name: "Oral Surgery" },
                { name: "Prosthodontics" }
              ]
            },
            {
              name: "Nursing",
              children: [{ name: "General Nursing" }, { name: "Midwifery" }]
            },
            {
              name: "Allied Health",
              children: [
                { name: "Physiotherapy" },
                { name: "Occupational Therapy" },
                { name: "Medical Lab Technology" }
              ]
            }
          ]
        }
      ]
    } as any;

    const container = containerRef.current;
    if (!container) return;
    d3.select(container).select("svg").remove();

    const svgWidth = 4000;
    const svgHeight = 3000;

    const svg = d3
      .select(container)
      .append("svg")
      .attr("width", svgWidth)
      .attr("height", svgHeight)
      .style("display", "block");

    const g = svg.append("g");

    let i = 0;
    const nodeIdMap = new WeakMap<any, string>();
    const duration = 750;
    const topPadding = 160;

    const treemap = d3.tree<any>()
      .nodeSize([200, 160])
      .separation((a, b) => (a.parent === b.parent ? 1.2 : 1.8));

    const root: any = d3.hierarchy<any>(treeData, (d: any) => d.children);
    root.x0 = svgWidth / 2;
    root.y0 = 150;
    root.children?.forEach(collapse as (d: any) => void);
    update(root);

    function collapse(d: any) {
      if (d.children) {
        d._children = d.children as any[];
        d._children.forEach(collapse);
        d.children = null;
      }
    }

    function update(source: any) {
      const treeDataComputed = treemap(root as any);
      const nodes = treeDataComputed.descendants() as any[];
      const links = (treeDataComputed.descendants().slice(1) as unknown) as any[];

      nodes.forEach(d => { d.y = topPadding + d.depth * 140; });

      const rootNode = nodes.find(n => n.depth === 0);
      if (rootNode) {
        const offsetX = svgWidth / 2 - rootNode.x;
        nodes.forEach(d => { d.x += offsetX; });
      }

      const node = g.selectAll<SVGGElement, any>("g.node").data(
        nodes,
        (d: any) => {
          let id = nodeIdMap.get(d);
          if (!id) { id = String(++i); nodeIdMap.set(d, id); }
          return id;
        }
      );

      const nodeEnter = node
        .enter()
        .append("g")
        .attr("class", "node")
        .attr("transform", () => `translate(${source.x0 ?? 0},${source.y0 ?? 0})`)
        .on("click", (event, d) => click(event, d));

      const rectWidth = 200;
      const rectHeight = 55;

      nodeEnter
        .append("rect")
        .attr("class", "node-rect")
        .attr("width", rectWidth)
        .attr("height", rectHeight)
        .attr("x", -rectWidth / 2)
        .attr("y", -rectHeight / 2)
        .attr("rx", 10)
        .attr("ry", 10)
        .attr("fill", (d: any) => {
          if (d.depth === 0) return "#4CAF50";
          if (d.depth === 1) return "#2196F3";
          if (d.depth === 2) return "#FF9800";
          return "#9C27B0";
        })
        .attr("stroke", "#333")
        .attr("stroke-width", 2)
        .style("filter", "drop-shadow(2px 2px 4px rgba(0,0,0,0.3))")
        .style("cursor", "pointer");

      nodeEnter
        .append("text")
        .attr("dy", "0.35em")
        .attr("text-anchor", "middle")
        .attr("fill", "white")
        .style("font-size", "13px")
        .style("font-family", "Arial, sans-serif")
        .style("font-weight", "bold")
        .style("text-shadow", "1px 1px 2px rgba(0,0,0,0.7)")
        .text((d: any) => (d.data.name.length > 25 ? `${d.data.name.substring(0, 22)}...` : d.data.name));

      const nodeUpdate = nodeEnter.merge(node as any);

      nodeUpdate
        .transition()
        .duration(duration)
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`);

      nodeUpdate
        .select<SVGRectElement>("rect.node-rect")
        .transition()
        .duration(300)
        .attr("fill", (d: any) => {
          let baseColor = "#9C27B0";
          if (d.depth === 0) baseColor = "#4CAF50";
          else if (d.depth === 1) baseColor = "#2196F3";
          else if (d.depth === 2) baseColor = "#FF9800";
          if (d.children) return (d3.color(baseColor) as any).brighter(0.1).formatHex();
          else if (d._children) return (d3.color(baseColor) as any).darker(0.1).formatHex();
          return baseColor;
        });

      (node
        .exit()
        .transition()
        .duration(duration)
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`)
        .remove()
        .select("rect").style("fill-opacity", String(1e-6))) as any;

      const link = g.selectAll<SVGPathElement, any>("path.link").data(
        links,
        (d: any) => {
          let id = nodeIdMap.get(d);
          if (!id) { id = String(++i); nodeIdMap.set(d, id); }
          return id;
        }
      );

      const linkEnter = link
        .enter()
        .insert("path", "g")
        .attr("class", "link")
        .attr("fill", "none")
        .attr("stroke", "#999")
        .attr("stroke-width", 2)
        .attr("d", () => diagonal({ x: source.x0 ?? 0, y: source.y0 ?? 0 }, { x: source.x0 ?? 0, y: source.y0 ?? 0 }));

      (linkEnter
        .merge(link as any) as any)
        .transition()
        .duration(duration)
        .attr("d", (d: any) =>
          diagonal(
            { x: d.x, y: d.y },
            { x: (d.parent as any | null)?.x ?? d.x, y: (d.parent as any | null)?.y ?? d.y }
          )
        ) as any;

      (link
        .exit()
        .transition()
        .duration(duration)
        .attr("d", (d: any) => diagonal({ x: d.x, y: d.y }, { x: d.x, y: d.y }))
        .remove()) as any;

      nodes.forEach(d => { d.x0 = d.x; d.y0 = d.y; });

      function getPathToRoot(node: any) {
        const path: any[] = [];
        let current: any | null = node;
        while (current) {
          path.push(current);
          current = (current.parent as any | null) ?? null;
        }
        return path.reverse();
      }

      function click(event: unknown, d: any) {
        if (d.children) {
          d._children = d.children;
          d.children = null;
        } else {
          d.children = d._children ?? null;
          d._children = null;
        }
        update(d);
        setTimeout(() => { panToNode(d); }, duration + 100);

        const path = getPathToRoot(d).map((n: any) => n.data.name as string);
        const isLeaf = !d.children && !d._children;
        if (isLeaf) {
          const mapped: PathwayDetails | null = (nodeDetails as any)[d.data.name] || (path.includes("Engineering") && path.includes("B.Tech") ? (btechBranchDetails as any)[d.data.name] : null);
          if (mapped) {
            onLeafSelect(mapped);
          }
        }
      }
    }

    function diagonal(s: { x: number; y: number }, d: { x: number; y: number }) {
      const path = `M ${s.x} ${s.y}
              C ${s.x} ${(s.y + d.y) / 2},
                ${d.x} ${(s.y + d.y) / 2},
                ${d.x} ${d.y}`;
      return path;
    }

    function panToNode(d: any) {
      const currentWidth = container.clientWidth;
      const currentHeight = container.clientHeight;
      const svgWidth = 4000;
      const svgHeight = 3000;
      const targetScrollLeft = Math.max(0, Math.min(d.x - currentWidth / 2, svgWidth - currentWidth));
      const targetScrollTop = Math.max(0, Math.min(d.y - currentHeight / 2, svgHeight - currentHeight));
      const startLeft = container.scrollLeft;
      const startTop = container.scrollTop;
      const deltaLeft = targetScrollLeft - startLeft;
      const deltaTop = targetScrollTop - startTop;
      const animationDuration = 600;
      let startTime: number | null = null;
      function animateScroll(timestamp: number) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / animationDuration, 1);
        const easeInOutQuad = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        container.scrollLeft = startLeft + deltaLeft * easeInOutQuad;
        container.scrollTop = startTop + deltaTop * easeInOutQuad;
        if (progress < 1) requestAnimationFrame(animateScroll);
      }
      requestAnimationFrame(animateScroll);
    }

    setTimeout(() => {
      const currentWidth = container.clientWidth;
      const currentHeight = container.clientHeight;
      const svgWidth = 4000;
      const svgHeight = 3000;
      const targetScrollLeft = Math.max(0, Math.min((root.x0 ?? 0) - currentWidth / 2, svgWidth - currentWidth));
      const targetScrollTop = Math.max(0, Math.min((root.y0 ?? 0) - 40, svgHeight - currentHeight));
      container.scrollLeft = targetScrollLeft;
      container.scrollTop = targetScrollTop;
    }, 100);

    return () => { d3.select(container).select("svg").remove(); };
  }, []);

  return (
    <div className="py-6">
      <style>{`
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          .no-scrollbar::-webkit-scrollbar { display: none; }
        `}</style>
      <div 
        ref={containerRef}
        className="no-scrollbar"
        style={{ 
          width: "100%", 
          height: "70vh", 
          overflow: "auto",
          background: "transparent",
          scrollBehavior: "auto"
        }}
      />
    </div>
  );
};

const CareerTree = () => {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['class-12']));
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState<PathwayDetails | null>(null);

  const careerData: CareerNode = {
    id: 'class-12',
    name: 'Class 12',
    type: 'class',
    children: [
      {
        id: 'science',
        name: 'Science (PCM/PCB)',
        type: 'stream',
        children: [
          {
            id: 'engineering',
            name: 'Engineering',
            type: 'degree',
            children: [
              {
                id: 'computer-engineering',
                name: 'Computer Science',
                type: 'specialization',
                children: [
                  {
                    id: 'software-engineer',
                    name: 'Software Engineer',
                    type: 'career',
                    salary: '₹6-25 LPA',
                    growth: 'High',
                    description: 'Design and develop software applications'
                  },
                  {
                    id: 'data-scientist',
                    name: 'Data Scientist',
                    type: 'career',
                    salary: '₹8-30 LPA',
                    growth: 'Very High',
                    description: 'Analyze complex data to drive business decisions'
                  }
                ]
              },
              {
                id: 'mechanical-engineering',
                name: 'Mechanical Engineering',
                type: 'specialization',
                children: [
                  {
                    id: 'design-engineer',
                    name: 'Design Engineer',
                    type: 'career',
                    salary: '₹4-15 LPA',
                    growth: 'Medium',
                    description: 'Create and improve mechanical systems'
                  }
                ]
              }
            ]
          },
          {
            id: 'medical',
            name: 'Medical',
            type: 'degree',
            children: [
              {
                id: 'mbbs',
                name: 'MBBS',
                type: 'specialization',
                children: [
                  {
                    id: 'doctor',
                    name: 'General Physician',
                    type: 'career',
                    salary: '₹10-50 LPA',
                    growth: 'High',
                    description: 'Diagnose and treat patients'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'commerce',
        name: 'Commerce',
        type: 'stream',
        children: [
          {
            id: 'bcom',
            name: 'B.Com',
            type: 'degree',
            children: [
              {
                id: 'accounting',
                name: 'Accounting & Finance',
                type: 'specialization',
                children: [
                  {
                    id: 'chartered-accountant',
                    name: 'Chartered Accountant',
                    type: 'career',
                    salary: '₹8-40 LPA',
                    growth: 'High',
                    description: 'Manage financial records and provide advisory services'
                  }
                ]
              }
            ]
          },
          {
            id: 'bba',
            name: 'BBA',
            type: 'degree',
            children: [
              {
                id: 'management',
                name: 'Management',
                type: 'specialization',
                children: [
                  {
                    id: 'business-analyst',
                    name: 'Business Analyst',
                    type: 'career',
                    salary: '₹5-20 LPA',
                    growth: 'High',
                    description: 'Analyze business processes and recommend improvements'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'arts',
        name: 'Arts/Humanities',
        type: 'stream',
        children: [
          {
            id: 'ba',
            name: 'BA',
            type: 'degree',
            children: [
              {
                id: 'psychology',
                name: 'Psychology',
                type: 'specialization',
                children: [
                  {
                    id: 'counselor',
                    name: 'Counselor',
                    type: 'career',
                    salary: '₹3-12 LPA',
                    growth: 'Medium',
                    description: 'Help people overcome personal challenges'
                  }
                ]
              },
              {
                id: 'journalism',
                name: 'Journalism',
                type: 'specialization',
                children: [
                  {
                    id: 'reporter',
                    name: 'Journalist',
                    type: 'career',
                    salary: '₹3-15 LPA',
                    growth: 'Medium',
                    description: 'Research and report news stories'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  };

  const toggleNode = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'class': return GraduationCap;
      case 'stream': return TreePine;
      case 'degree': return GraduationCap;
      case 'specialization': return Briefcase;
      case 'career': return Briefcase;
      default: return TreePine;
    }
  };

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'class': return 'bg-primary text-primary-foreground';
      case 'stream': return 'bg-accent text-accent-foreground';
      case 'degree': return 'bg-success text-success-foreground';
      case 'specialization': return 'bg-warning text-warning-foreground';
      case 'career': return 'bg-secondary text-secondary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const renderNode = (node: CareerNode, level: number = 0): React.ReactNode => {
    const isExpanded = expandedNodes.has(node.id);
    const hasChildren = node.children && node.children.length > 0;
    const Icon = getNodeIcon(node.type);

    return (
      <div key={node.id} className="mb-4">
        <Card className={`cursor-pointer transition-all duration-200 ${isExpanded ? 'shadow-elegant' : 'hover:shadow-soft'}`}
              style={{ marginLeft: `${level * 24}px` }}>
          <CardHeader 
            className="py-4"
            onClick={() => hasChildren && toggleNode(node.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {hasChildren && (
                  <div className="flex-shrink-0">
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                )}
                <div className={`p-2 rounded-lg ${getNodeColor(node.type)}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <CardTitle className="text-lg">{node.name}</CardTitle>
                  {node.description && (
                    <CardDescription className="mt-1">
                      {node.description}
                    </CardDescription>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {node.salary && (
                  <Badge variant="outline" className="text-success">
                    {node.salary}
                  </Badge>
                )}
                {node.growth && (
                  <Badge variant="outline" className={
                    node.growth === 'Very High' ? 'text-primary' :
                    node.growth === 'High' ? 'text-accent' :
                    'text-warning'
                  }>
                    {node.growth} Growth
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>
        </Card>

        {isExpanded && hasChildren && (
          <div className="mt-2">
            {node.children!.map(child => renderNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <Layout>
      <div className="container py-12">
        <div className="mx-auto max-w-6xl">
          {/* Dynamic D3 Tree at the top */}
          <D3CareerTree onLeafSelect={(d) => { setDetails(d); setOpen(true); }} />

          <div className="text-center mb-12">
            <div className="inline-flex p-4 rounded-full bg-accent/10 mb-4">
              <TreePine className="h-8 w-8 text-accent" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Interactive Career Tree</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore the complete journey from Class 12 to your dream career. 
              Click on any node to expand and discover the pathways available to you.
            </p>
          </div>

          <div className="mb-8">
            <Card className="bg-gradient-card border-0">
              <CardContent className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium">Class</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-accent text-accent-foreground p-2 rounded-lg">
                      <TreePine className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium">Stream</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-success text-success-foreground p-2 rounded-lg">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium">Degree</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-warning text-warning-foreground p-2 rounded-lg">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium">Specialization</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-secondary text-secondary-foreground p-2 rounded-lg">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium">Career</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            {renderNode(careerData)}
          </div>

          <div className="mt-12 text-center">
            <Card className="bg-muted/30 border-0">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4">Need Personalized Guidance?</h3>
                <p className="text-muted-foreground mb-6">
                  Take our aptitude quiz to get personalized career recommendations based on your interests and strengths.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild>
                    <a href="/quiz">Take Aptitude Quiz</a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href="/ai-mentor">Chat with AI Mentor</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        {open ? (
          <PathwayCard open={open} details={details} onClose={() => setOpen(false)} />
        ) : null}
      </div>
    </Layout>
  );
};

export default CareerTree;