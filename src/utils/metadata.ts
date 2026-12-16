import type { Metadata } from "next";
import { CourseProps } from "@/types/course";
import { ProjectProps } from "@/types/project";
import { WorkshopProps } from "@/types/workshop";
import { CertificateProps } from "@/types/certificate";

const SITE_NAME = "Coding Latam";
const SITE_URL = "https://codinglatam.dev";
// Generada por src/app/opengraph-image.tsx con el mensaje actual del home.
const DEFAULT_IMAGE = "https://codinglatam.dev/opengraph-image";
const SITE_DESCRIPTION =
  "Socio tecnológico de empresas y equipos: capacitación en IA, agentes a medida y automatización de procesos.";

export function generateSiteMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      template: `%s | ${SITE_NAME}`,
      default: `Capacitación e implementación de IA para empresas | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    openGraph: {
      title: SITE_NAME,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      siteName: SITE_NAME,
      images: [
        {
          url: DEFAULT_IMAGE,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} og image`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_NAME,
      description: SITE_DESCRIPTION,
      images: [DEFAULT_IMAGE],
    },
    verification: {
      other: {
        "facebook-domain-verification": "jl7lx42h0rry0wbp0dqcxma9jki6z4",
      },
    },
  };
}

export function generateCourseMetadata(course: CourseProps): Metadata {
  return {
    title: course.title,
    description: course.shortDescription,
    openGraph: {
      title: course.title,
      description: course.shortDescription,
      url: `${SITE_URL}/cursos/${course.slug}`,
      siteName: SITE_NAME,
      images: [
        {
          url: course.image,
          width: 1200,
          height: 630,
          alt: course.title,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: course.title,
      description: course.shortDescription,
      images: [course.image],
    },
  };
}

export function generateProjectMetadata(project: ProjectProps): Metadata {
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      url: `${SITE_URL}/proyectos/${project.slug}`,
      siteName: SITE_NAME,
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export function generateWorkshopMetadata(workshop: WorkshopProps): Metadata {
  return {
    title: workshop.title,
    description: workshop.description,
    openGraph: {
      title: workshop.title,
      description: workshop.description,
      url: `${SITE_URL}/workshops/${workshop.slug}`,
      siteName: SITE_NAME,
      images: [
        {
          url: workshop.image,
          width: 1200,
          height: 630,
          alt: workshop.title,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: workshop.title,
      description: workshop.description,
      images: [workshop.image],
    },
  };
}

export function generateCertificateMetadata(certificate: CertificateProps): Metadata {
  const title = `Certificado de ${certificate.studentName} | ${certificate.courseName}`;
  const description = `${certificate.studentName} completó el curso ${certificate.courseName} en Coding Latam`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/certificados/${certificate.code}`,
      siteName: SITE_NAME,
      images: [
        {
          url: DEFAULT_IMAGE,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_IMAGE],
    },
  };
}

export function generatePageMetadata(
  title: string,
  description: string,
  path?: string,
  image: string = DEFAULT_IMAGE
): Metadata {
  const url = path ? `${SITE_URL}${path}` : SITE_URL;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} - ${SITE_NAME}`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}