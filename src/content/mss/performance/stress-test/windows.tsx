import { Paragraph, Heading, Table, TableHeader, TableHead, TableBody, TableCell, TableRow, Alert } from "@/components/ui";
import { List } from "@/components/ui/list";
import type { DocPageMeta } from "@/lib/types";

function ResultsTable({ rows }: { rows: Array<[string, string, string, string, string, string]> }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Configuration</TableHead>
          <TableHead>Save Time (ms)</TableHead>
          <TableHead>Load Time (ms)</TableHead>
          <TableHead>Save GC (KB)</TableHead>
          <TableHead>Load GC (KB)</TableHead>
          <TableHead>File Size (KB)</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(([configuration, saveTime, loadTime, saveGc, loadGc, fileSize]) => (
          <TableRow key={configuration}>
            <TableCell>{configuration}</TableCell>
            <TableCell>{saveTime}</TableCell>
            <TableCell>{loadTime}</TableCell>
            <TableCell>{saveGc}</TableCell>
            <TableCell>{loadGc}</TableCell>
            <TableCell>{fileSize}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function Content() {
  return (
    <>
      <Heading>Stress Test (Windows)</Heading>

      <Heading size="h2">Test Environment</Heading>
      <List type="unordered">
        <span><strong>CPU:</strong> Intel Core i5-9600K @ 3.70GHz</span>
        <span><strong>RAM:</strong> 32 GB</span>
        <span><strong>OS:</strong> Windows 11</span>
      </List>

      <Paragraph>
        The tables below detail the performance impact of every included serialization, compression, and encryption combination when processing 10,000 components.
      </Paragraph>

      <Heading size="h2">Performance Results (Mono)</Heading>
      <ResultsTable
        rows={[
          ["JSON Serializer", "1167.82", "710.00", "1521.93", "1027.05", "2021.38"],
          ["JSON + AES", "1202.26", "729.20", "1521.98", "1027.13", "2021.41"],
          ["JSON + GZip", "1272.24", "686.77", "1521.95", "1027.04", "345.52"],
          ["JSON + GZip + AES", "1214.72", "690.95", "1521.99", "1027.10", "345.27"],
          ["MSS Serializer", "1132.52", "673.12", "1522.30", "1015.46", "1587.78"],
          ["MSS + AES", "1221.58", "698.43", "1522.35", "1015.53", "1587.81"],
          ["MSS + GZip", "1264.55", "670.45", "1522.32", "1015.46", "335.90"],
          ["MSS + GZip + AES", "1193.12", "673.86", "1522.37", "1015.50", "335.69"],
          ["XML Serializer", "1181.43", "1279.97", "1521.94", "1549.80", "3095.65"],
          ["XML + AES", "1244.31", "1338.62", "1521.99", "1549.88", "3095.67"],
          ["XML + GZip", "1281.60", "1383.47", "1521.96", "1549.81", "367.94"],
          ["XML + GZip + AES", "1252.34", "1331.05", "1522.00", "1549.88", "367.97"],
        ]}
      />

      <Heading size="h2">Performance Results (IL2CPP)</Heading>
      <ResultsTable
        rows={[
          ["JSON Serializer", "4082.22", "2829.17", "1940.39", "3160.21", "2021.38"],
          ["JSON + AES", "4239.23", "2785.93", "1940.44", "3160.36", "2021.41"],
          ["JSON + GZip", "4102.05", "2792.34", "1940.41", "3160.21", "345.48"],
          ["JSON + GZip + AES", "3970.03", "2764.96", "1940.45", "3160.31", "345.34"],
          ["MSS Serializer", "3846.87", "2740.10", "1940.76", "3148.67", "1587.79"],
          ["MSS + AES", "4283.76", "2728.77", "1940.81", "3148.75", "1587.81"],
          ["MSS + GZip", "3483.28", "2736.92", "1940.78", "3148.66", "335.96"],
          ["MSS + GZip + AES", "3341.32", "2712.90", "1940.82", "3148.71", "335.89"],
          ["XML Serializer", "3317.04", "2904.79", "1940.40", "3607.41", "3095.65"],
          ["XML + AES", "3376.84", "2887.50", "1940.44", "3607.57", "3095.67"],
          ["XML + GZip", "3375.88", "2920.62", "1940.41", "3607.42", "368.53"],
          ["XML + GZip + AES", "3370.44", "2874.36", "1940.46", "3607.48", "368.39"],
        ]}
      />

      <Alert type="info" noMargin>
        <strong>Note:</strong> These benchmarks measure raw synchronous execution throughput. In production, MSS utilizes thread-safe asynchronous I/O to process these heavy serialization workloads in the background without blocking the main Unity thread.
      </Alert>
    </>
  );
}

export const page: DocPageMeta = {
  label: 'Windows',
  section: 'overview',
  order: 0,
  Content: Content,
};