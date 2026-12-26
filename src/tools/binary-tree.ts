export interface BinaryTreeNode<T> {
  data: T
  count: number
  left: BinaryTreeNode<T> | null
  right: BinaryTreeNode<T> | null
}

/** 可重复值计数的二叉搜索树。 */
export default class BinarySearchTree<T> {
  root: BinaryTreeNode<T> | null = null

  constructor(values: Iterable<T> = []) {
    for (const value of values) this.insert(value)
  }

  insert(data: T): void {
    if (!this.root) { this.root = this.node(data); return }
    let current = this.root
    while (true) {
      const order = this.compare(data, current.data)
      if (order === 0) { current.count += 1; return }
      const side = order < 0 ? 'left' : 'right'
      if (!current[side]) { current[side] = this.node(data); return }
      current = current[side]!
    }
  }

  find(data: T): BinaryTreeNode<T> | null {
    let current = this.root
    while (current) {
      const order = this.compare(data, current.data)
      if (!order) return current
      current = order < 0 ? current.left : current.right
    }
    return null
  }

  remove(data: T): boolean {
    const existing = this.find(data)
    if (!existing) return false
    if (existing.count > 1) { existing.count -= 1; return true }
    const removeNode = (node: BinaryTreeNode<T> | null): BinaryTreeNode<T> | null => {
      if (!node) return null
      const order = this.compare(data, node.data)
      if (order < 0) node.left = removeNode(node.left)
      else if (order > 0) node.right = removeNode(node.right)
      else {
        if (!node.left) return node.right
        if (!node.right) return node.left
        let successor = node.right
        while (successor.left) successor = successor.left
        node.data = successor.data
        node.count = successor.count
        const successorData = successor.data
        node.right = this.removeWholeNode(node.right, successorData)
      }
      return node
    }
    this.root = removeNode(this.root)
    return true
  }

  getMinNode(node: BinaryTreeNode<T> | null = this.root): BinaryTreeNode<T> | null {
    if (!node) return null
    while (node.left) node = node.left
    return node
  }

  getMaxNode(node: BinaryTreeNode<T> | null = this.root): BinaryTreeNode<T> | null {
    if (!node) return null
    while (node.right) node = node.right
    return node
  }

  private node(data: T): BinaryTreeNode<T> { return { data, count: 1, left: null, right: null } }
  private compare(a: T, b: T): number {
    if (a === b) return 0
    if (a == null) return -1
    if (b == null) return 1
    return a < b ? -1 : 1
  }
  private removeWholeNode(node: BinaryTreeNode<T> | null, data: T): BinaryTreeNode<T> | null {
    if (!node) return null
    const order = this.compare(data, node.data)
    if (order < 0) node.left = this.removeWholeNode(node.left, data)
    else if (order > 0) node.right = this.removeWholeNode(node.right, data)
    else if (!node.left) return node.right
    else if (!node.right) return node.left
    return node
  }
}
