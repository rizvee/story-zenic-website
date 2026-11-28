import { groq } from "next-sanity";

const IMAGE_PROJECTION = `{
  ...,
  asset->{
    _id,
    url,
    metadata {
      lqip,
      dimensions { width, height, aspectRatio }
    }
  }
}`;

const PROJECT_SUMMARY_PROJECTION = `{
  _id,
  title,
  "slug": slug.current,
  category,
  editorialLabel,
  summary,
  "coverImage": coverImage ${IMAGE_PROJECTION},
  "cardImage": cardImage ${IMAGE_PROJECTION},
  "heroStill": heroStill ${IMAGE_PROJECTION},
  "videoDuration": videoSource.duration,
  videoSource {
    provider,
    url,
    aspectRatio,
    duration
  },
  primaryCutNotes,
  publishedAt
}`;

/**
 * Single homepage ordering source: siteSettings.heroProjectRefs[]->
 * Only published project documents are dereferenced.
 */
export const HOME_DATA_QUERY = groq`{
  "featuredProjects": coalesce(
    *[_type == "siteSettings" && !(_id in path("drafts.**"))][0].heroProjectRefs[defined(@->slug.current) && !(@->_id in path("drafts.**"))]-> ${PROJECT_SUMMARY_PROJECTION},
    []
  ),
  "serviceLinks": *[_type == "siteSettings" && !(_id in path("drafts.**"))][0].serviceProjectLinks {
    "longFormProject": longFormProject->{ title, "slug": slug.current, category },
    "shortFormProject": shortFormProject->{ title, "slug": slug.current, category },
    "motionThumbnailsProject": motionThumbnailsProject->{ title, "slug": slug.current, category }
  }
}`;

export const ALL_PROJECTS_QUERY = groq`
  *[_type == "project" && defined(slug.current) && !(_id in path("drafts.**"))]
  | order(publishedAt desc, _createdAt desc)
  ${PROJECT_SUMMARY_PROJECTION}
`;

/**
 * Un-cleared clientName and results are omitted at the query layer,
 * never relying solely on a frontend visibility toggle.
 */
export const PROJECT_BY_SLUG_QUERY = groq`
  *[_type == "project" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
    _id,
    title,
    "slug": slug.current,
    category,
    editorialLabel,
    summary,
    "coverImage": coverImage ${IMAGE_PROJECTION},
    "cardImage": cardImage ${IMAGE_PROJECTION},
    "heroStill": heroStill ${IMAGE_PROJECTION},
    videoSource {
      provider,
      url,
      aspectRatio,
      duration
    },
    alternateCut {
      provider,
      url,
      aspectRatio,
      duration
    },
    "alternateCutPoster": alternateCutPoster ${IMAGE_PROJECTION},
    primaryCutNotes,
    alternateCutNotes,
    brief,
    workPerformed,
    deliverables,
    "clientName": select(clientPermissionGranted == true => clientName, null),
    "results": select(clientPermissionGranted == true => results, null),
    publishedAt
  }
`;

export const RELATED_PROJECTS_QUERY = groq`
  *[_type == "project" && defined(slug.current) && slug.current != $slug && !(_id in path("drafts.**"))]
  | order(publishedAt desc) [0...2]
  ${PROJECT_SUMMARY_PROJECTION}
`;

export const SERVICE_LINKS_QUERY = groq`
  *[_type == "siteSettings" && !(_id in path("drafts.**"))][0].serviceProjectLinks {
    "longFormProject": longFormProject->{ title, "slug": slug.current, category },
    "shortFormProject": shortFormProject->{ title, "slug": slug.current, category },
    "motionThumbnailsProject": motionThumbnailsProject->{ title, "slug": slug.current, category }
  }
`;
