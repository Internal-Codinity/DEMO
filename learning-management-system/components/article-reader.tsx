"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"

interface ArticleReaderProps {
  content: string
  onComplete?: () => void
}

export function ArticleReader({ content, onComplete }: ArticleReaderProps) {
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false)
  const articleRef = useRef<HTMLDivElement>(null)

  // For demo purposes, use placeholder content if none provided
  const placeholderContent = `
    <h2>SQL Joins Deep Dive</h2>
    <p>SQL joins are used to combine rows from two or more tables based on a related column between them. Understanding joins is crucial for effective database querying.</p>
    
    <h3>Types of SQL Joins</h3>
    <p>There are several types of joins in SQL:</p>
    <ul>
      <li><strong>INNER JOIN</strong>: Returns records that have matching values in both tables</li>
      <li><strong>LEFT JOIN</strong>: Returns all records from the left table, and the matched records from the right table</li>
      <li><strong>RIGHT JOIN</strong>: Returns all records from the right table, and the matched records from the left table</li>
      <li><strong>FULL JOIN</strong>: Returns all records when there is a match in either left or right table</li>
    </ul>
    
    <h3>INNER JOIN Example</h3>
    <pre><code>
    SELECT Orders.OrderID, Customers.CustomerName
    FROM Orders
    INNER JOIN Customers ON Orders.CustomerID = Customers.CustomerID;
    </code></pre>
    
    <p>This query will return all orders with customer information, but only for orders that have a matching customer.</p>
    
    <h3>LEFT JOIN Example</h3>
    <pre><code>
    SELECT Customers.CustomerName, Orders.OrderID
    FROM Customers
    LEFT JOIN Orders ON Customers.CustomerID = Customers.CustomerID;
    </code></pre>
    
    <p>This query will return all customers, and their orders if they have any. If a customer has no orders, the OrderID will be NULL.</p>
  `

  useEffect(() => {
    const handleScroll = () => {
      if (!articleRef.current || hasScrolledToBottom) return

      const { scrollTop, scrollHeight, clientHeight } = articleRef.current
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 50

      if (isAtBottom) {
        setHasScrolledToBottom(true)
        onComplete?.()
      }
    }

    const articleElement = articleRef.current
    if (articleElement) {
      articleElement.addEventListener("scroll", handleScroll)
    }

    return () => {
      if (articleElement) {
        articleElement.removeEventListener("scroll", handleScroll)
      }
    }
  }, [hasScrolledToBottom, onComplete])

  return (
    <Card className="p-6 max-w-3xl mx-auto">
      <div
        ref={articleRef}
        className="prose max-w-none max-h-[600px] overflow-auto"
        dangerouslySetInnerHTML={{ __html: content || placeholderContent }}
      />
    </Card>
  )
}
