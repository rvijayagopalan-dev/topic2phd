"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import StatCard from "../components/StatCard";
import styles from "./page.module.css";

const planes=[
"Discovery","Literature","Knowledge","Reasoning",
"Innovation","Methodology","Experiments","Validation",
"Writing","Publication","Governance","Analytics"
];

export default function Home(){
const [topic, setTopic] = useState("");
const [submittedTopic, setSubmittedTopic] = useState("");

function handleSubmit(event: FormEvent<HTMLFormElement>) {
event.preventDefault();
const normalizedTopic = topic.trim();

if (normalizedTopic) {
setSubmittedTopic(normalizedTopic);
}
}

return (
<main className={styles.main}>
<h1 className={styles.title}>Topic2PhD</h1>
<p className={styles.subtitle}>Autonomous Research Intelligence Platform</p>

<div className={styles.stats}>
<StatCard title="Research Score" value="91%"/>
<StatCard title="Novelty" value="87%"/>
<StatCard title="Evidence" value="94%"/>
<StatCard title="Publication" value="89%"/>
</div>

<form className={styles.startPanel} onSubmit={handleSubmit}>
<h2>Start Research</h2>
<label className={styles.label} htmlFor="research-topic">Research topic</label>
<input
id="research-topic"
name="topic"
placeholder="Enter research topic..."
value={topic}
onChange={(event) => setTopic(event.target.value)}
required
/>
<button type="submit" disabled={!topic.trim()}>
Start Topic2PhD
</button>
{submittedTopic && (
<p className={styles.status} role="status">
Research preparation queued for: <strong>{submittedTopic}</strong>
</p>
)}
</form>

<h2 className={styles.sectionTitle}>12 Research Intelligence Planes</h2>
<div className={styles.planes}>
{planes.map(p=>(
<div className={styles.plane} key={p}>
<h3>{p}</h3>
<p>AI-powered {p.toLowerCase()} capabilities.</p>
</div>
))}
</div>

<div className={styles.agentMesh}>
<h2>Autonomous Agent Mesh</h2>
<p>Discovery → Knowledge → Gap Discovery → Hypothesis → Methodology → Experiment → Validation → Writing → Publication</p>
</div>
</main>
)}
