import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { AtsResumeView } from "@/lib/atsResumeMapper";

const styles = StyleSheet.create({
  page: {
    paddingTop: 48,
    paddingBottom: 48,
    paddingLeft: 56,
    paddingRight: 56,
    fontFamily: "Helvetica",
    fontSize: 9,
    color: "#1f2937",
    lineHeight: 1.4,
  },
  name: {
    fontSize: 22,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: -0.2,
    color: "#111827",
    marginBottom: 6,
  },
  jobTitle: {
    fontFamily: "Courier",
    fontSize: 9,
    color: "#2b6cb0",
    marginTop: 3,
  },
  contactLine: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    marginTop: 6,
  },
  contactItem: {
    fontSize: 9,
    color: "#1f2937",
  },
  contactSep: {
    fontSize: 9,
    color: "#e5e7eb",
    marginHorizontal: 6,
  },
  headerRule: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  headerRuleAccent: {
    width: 60,
    height: 2.5,
    backgroundColor: "#2b6cb0",
  },
  headerRuleLine: {
    flex: 1,
    height: 0.75,
    backgroundColor: "#e5e7eb",
  },
  sectionLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    marginBottom: 4,
  },
  sectionSquare: {
    width: 5,
    height: 5,
    borderRadius: 1,
    backgroundColor: "#2b6cb0",
    marginRight: 6,
  },
  sectionLabelText: {
    fontSize: 9,
    fontWeight: 700,
    letterSpacing: 0.7,
    color: "#111827",
    marginRight: 6,
  },
  sectionRule: {
    flex: 1,
    height: 0.75,
    backgroundColor: "#e5e7eb",
  },
  summary: {
    fontSize: 9,
    lineHeight: 1.45,
    color: "#1f2937",
  },
  expEntry: {
    marginTop: 6,
  },
  expHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  expLeft: {
    flexDirection: "row",
    alignItems: "baseline",
    flexWrap: "wrap",
    flexShrink: 1,
  },
  expRole: {
    fontSize: 10,
    fontWeight: 700,
    color: "#111827",
  },
  dot: {
    fontSize: 10,
    color: "#9ca3af",
    marginHorizontal: 4,
  },
  expCompany: {
    fontSize: 10,
    fontWeight: 600,
    color: "#2b6cb0",
  },
  expDates: {
    fontFamily: "Courier",
    fontSize: 9,
    color: "#6b7280",
    flexShrink: 0,
  },
  bulletRow: {
    flexDirection: "row",
    marginTop: 1,
  },
  bulletDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: "#2b6cb0",
    marginTop: 3.5,
    marginRight: 6,
    flexShrink: 0,
  },
  bulletText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.45,
    color: "#1f2937",
  },
  eduEntry: {
    marginTop: 6,
  },
  eduDegree: {
    fontSize: 10,
    fontWeight: 700,
    color: "#111827",
  },
  eduSchool: {
    fontSize: 9,
    color: "#6b7280",
  },
  skillRow: {
    flexDirection: "row",
    marginTop: 3,
  },
  skillLabel: {
    width: 90,
    fontSize: 9,
    fontWeight: 700,
    color: "#111827",
  },
  skillValues: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.4,
    color: "#1f2937",
  },
  projectEntry: {
    marginTop: 6,
  },
  projectName: {
    fontSize: 10,
    fontWeight: 700,
    color: "#111827",
    marginBottom: 1,
  },
});

function SectionHeading({ label }: { label: string }) {
  return (
    <View style={styles.sectionLabelRow}>
      <View style={styles.sectionSquare} />
      <Text style={styles.sectionLabelText}>{label}</Text>
      <View style={styles.sectionRule} />
    </View>
  );
}

interface AtsBlueMonoPdfProps {
  data: AtsResumeView;
}

function AtsBlueMonoPdf({ data }: AtsBlueMonoPdfProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{data.name}</Text>
        {data.jobTitle ? <Text style={styles.jobTitle}>{data.jobTitle}</Text> : null}

        <View style={styles.contactLine}>
          {data.email ? <Text style={styles.contactItem}>{data.email}</Text> : null}
          {data.email && (data.phone || data.location || data.website) ? <Text style={styles.contactSep}>|</Text> : null}
          {data.phone ? <Text style={styles.contactItem}>{data.phone}</Text> : null}
          {data.phone && (data.location || data.website) ? <Text style={styles.contactSep}>|</Text> : null}
          {data.location ? <Text style={styles.contactItem}>{data.location}</Text> : null}
          {data.location && data.website ? <Text style={styles.contactSep}>|</Text> : null}
          {data.website ? <Text style={styles.contactItem}>{data.website}</Text> : null}
        </View>

        <View style={styles.headerRule}>
          <View style={styles.headerRuleAccent} />
          <View style={styles.headerRuleLine} />
        </View>

        {data.summary ? (
          <View>
            <SectionHeading label="SUMMARY" />
            <Text style={styles.summary}>{data.summary}</Text>
          </View>
        ) : null}

        {data.experience.length > 0 ? (
          <View>
            <SectionHeading label="EXPERIENCE" />
            {data.experience.map((exp, i) => (
              <View key={i} style={styles.expEntry}>
                <View style={styles.expHeader}>
                  <View style={styles.expLeft}>
                    <Text style={styles.expRole}>{exp.role}</Text>
                    {exp.company ? (
                      <>
                        <Text style={styles.dot}>·</Text>
                        <Text style={styles.expCompany}>{exp.company}</Text>
                      </>
                    ) : null}
                  </View>
                  {exp.startDate ? (
                    <Text style={styles.expDates}>{exp.startDate} – {exp.endDate}</Text>
                  ) : null}
                </View>
                {exp.description.map((desc, j) => (
                  <View key={j} style={styles.bulletRow}>
                    <View style={styles.bulletDot} />
                    <Text style={styles.bulletText}>{desc}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        ) : null}

        {data.education.length > 0 ? (
          <View>
            <SectionHeading label="EDUCATION" />
            {data.education.map((edu, i) => (
              <View key={i} style={styles.eduEntry}>
                <View style={styles.expHeader}>
                  <View style={styles.expLeft}>
                    <Text style={styles.eduDegree}>{edu.degree}</Text>
                    {edu.school ? (
                      <>
                        <Text style={styles.dot}>·</Text>
                        <Text style={styles.eduSchool}>{edu.school}</Text>
                      </>
                    ) : null}
                  </View>
                  {edu.startDate ? (
                    <Text style={styles.expDates}>{edu.startDate} – {edu.endDate}</Text>
                  ) : null}
                </View>
              </View>
            ))}
          </View>
        ) : null}

        {data.skillCategories.length > 0 ? (
          <View>
            <SectionHeading label="TECHNICAL SKILLS" />
            {data.skillCategories.map((cat, i) => (
              <View key={i} style={styles.skillRow}>
                <Text style={styles.skillLabel}>{cat.category}</Text>
                <Text style={styles.skillValues}>{cat.skills.join(", ")}</Text>
              </View>
            ))}
          </View>
        ) : data.skills.length > 0 ? (
          <View>
            <SectionHeading label="TECHNICAL SKILLS" />
            <Text style={styles.skillValues}>{data.skills.join(", ")}</Text>
          </View>
        ) : null}

        {data.projects.length > 0 ? (
          <View>
            <SectionHeading label="PROJECTS" />
            {data.projects.map((proj, i) => (
              <View key={i} style={styles.projectEntry}>
                <Text style={styles.projectName}>{proj.name}</Text>
                {proj.description.map((desc, j) => (
                  <View key={j} style={styles.bulletRow}>
                    <View style={styles.bulletDot} />
                    <Text style={styles.bulletText}>{desc}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        ) : null}
      </Page>
    </Document>
  );
}

export default AtsBlueMonoPdf;
