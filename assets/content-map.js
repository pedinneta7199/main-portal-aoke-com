const contentMap = [
  {
    id: "portal-home",
    title: "首页",
    tags: ["aoke", "导航", "门户"],
    url: "https://main-portal-aoke.com/home",
    children: [
      { id: "hero", title: "主视觉", tags: ["banner", "aoke", "热点"] },
      { id: "quick-links", title: "快捷链接", tags: ["链接", "导航"] }
    ]
  },
  {
    id: "services",
    title: "服务",
    tags: ["aoke", "服务", "支持"],
    url: "https://main-portal-aoke.com/services",
    children: [
      { id: "web-dev", title: "网站开发", tags: ["开发", "aoke", "前端"] },
      { id: "cloud-solutions", title: "云解决方案", tags: ["云", "基础设施"] }
    ]
  },
  {
    id: "about",
    title: "关于我们",
    tags: ["aoke", "介绍", "团队"],
    url: "https://main-portal-aoke.com/about",
    children: [
      { id: "team", title: "团队成员", tags: ["团队", "文化"] },
      { id: "history", title: "发展历程", tags: ["历程", "aoke"] }
    ]
  }
];

function flattenContentTree(nodes) {
  const flat = [];
  for (const node of nodes) {
    flat.push({ id: node.id, title: node.title, tags: node.tags, url: node.url || "" });
    if (node.children && Array.isArray(node.children)) {
      for (const child of node.children) {
        flat.push({ id: child.id, title: child.title, tags: child.tags, url: node.url || "" });
      }
    }
  }
  return flat;
}

function searchByKeyword(items, keyword) {
  const lowerKeyword = keyword.toLowerCase().trim();
  if (!lowerKeyword) return items;
  return items.filter(item => {
    const titleMatch = item.title.toLowerCase().includes(lowerKeyword);
    const tagMatch = item.tags.some(tag => tag.toLowerCase().includes(lowerKeyword));
    const idMatch = item.id.toLowerCase().includes(lowerKeyword);
    return titleMatch || tagMatch || idMatch;
  });
}

function tagFilter(items, requiredTags) {
  if (!requiredTags || requiredTags.length === 0) return items;
  return items.filter(item =>
    requiredTags.every(tag =>
      item.tags.some(t => t.toLowerCase() === tag.toLowerCase())
    )
  );
}

const flatContent = flattenContentTree(contentMap);
const searchResults = searchByKeyword(flatContent, "aoke");
const filteredByTag = tagFilter(flatContent, ["aoke", "导航"]);

const config = {
  sourceUrl: "https://main-portal-aoke.com",
  defaultKeyword: "aoke",
  contentVersion: "2.1.0"
};

export { contentMap, flatContent, searchByKeyword, tagFilter, searchResults, filteredByTag, config };