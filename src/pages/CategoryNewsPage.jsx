import { useEffect, useMemo } from 'react'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import Typography from '@mui/material/Typography'
import { useDispatch, useSelector } from 'react-redux'
import { Link as RouterLink, useParams, useSearchParams } from 'react-router-dom'
import CategoryHeaderMenu from '../features/categories/components/CategoryHeaderMenu'
import {
  selectCategories,
  selectCategoriesError,
  selectCategoriesStatus,
} from '../features/categories/categorySelectors'
import { fetchCategoriesRequest } from '../features/categories/categorySlice'
import LatestNewsSection from '../features/news/components/LatestNewsSection'
import {
  selectSubCategoryNews,
  selectSubCategoryNewsError,
  selectSubCategoryNewsStatus,
} from '../features/news/newsSelectors'
import { fetchSubCategoryNewsRequest } from '../features/news/newsSlice'
import {
  selectSubCategoryCategoryName,
  selectSubCategories,
  selectSubCategoriesError,
  selectSubCategoriesStatus,
} from '../features/subCategories/subCategorySelectors'
import { fetchSubCategoriesRequest } from '../features/subCategories/subCategorySlice'
import { API_BASE_URL } from '../services/httpClient'
import {
  getCategoryId,
  getCategoryName,
  getSubCategoryId,
  getSubCategoryName,
} from '../utils/category'

export default function CategoryNewsPage() {
  const { categoryId } = useParams()
  const dispatch = useDispatch()
  const [searchParams, setSearchParams] = useSearchParams()

  const categories = useSelector(selectCategories)
  const categoriesStatus = useSelector(selectCategoriesStatus)
  const categoriesError = useSelector(selectCategoriesError)
  const subCategories = useSelector(selectSubCategories)
  const subCategoryCategoryName = useSelector(selectSubCategoryCategoryName)
  const subCategoriesStatus = useSelector(selectSubCategoriesStatus)
  const subCategoriesError = useSelector(selectSubCategoriesError)
  const subCategoryNews = useSelector(selectSubCategoryNews)
  const subCategoryNewsStatus = useSelector(selectSubCategoryNewsStatus)
  const subCategoryNewsError = useSelector(selectSubCategoryNewsError)

  useEffect(() => {
    if (categoriesStatus === 'idle') {
      dispatch(fetchCategoriesRequest())
    }
  }, [categoriesStatus, dispatch])

  useEffect(() => {
    if (categoryId) {
      dispatch(fetchSubCategoriesRequest(categoryId))
    }
  }, [categoryId, dispatch])

  const category = useMemo(
    () =>
      categories.find(
        (item, index) => String(getCategoryId(item, index)) === String(categoryId),
      ),
    [categories, categoryId],
  )

  const selectedSubCategoryId = useMemo(() => {
    const tabParam = searchParams.get('subCategoryId')

    if (
      tabParam &&
      subCategories.some(
        (item, index) => String(getSubCategoryId(item, index)) === String(tabParam),
      )
    ) {
      return String(tabParam)
    }

    if (subCategories.length > 0) {
      return String(getSubCategoryId(subCategories[0], 0))
    }

    return false
  }, [searchParams, subCategories])

  useEffect(() => {
    if (selectedSubCategoryId && searchParams.get('subCategoryId') !== selectedSubCategoryId) {
      setSearchParams({ subCategoryId: selectedSubCategoryId }, { replace: true })
    }
  }, [searchParams, selectedSubCategoryId, setSearchParams])

  useEffect(() => {
    if (selectedSubCategoryId) {
      dispatch(
        fetchSubCategoryNewsRequest({
          subCategoryId: selectedSubCategoryId,
          pageNum: 0,
          pageSize: 10,
          title: '',
        }),
      )
    }
  }, [dispatch, selectedSubCategoryId])

  const activeSubCategory = useMemo(
    () =>
      subCategories.find(
        (item, index) =>
          String(getSubCategoryId(item, index)) === String(selectedSubCategoryId),
      ),
    [selectedSubCategoryId, subCategories],
  )

  return (
    <main className="page-shell">
      <CategoryHeaderMenu
        apiBaseUrl={API_BASE_URL}
        activeCategoryId={categoryId}
        categories={categories}
        status={categoriesStatus}
        errorMessage={categoriesError}
      />

      <section className="category-page-shell">
        <div className="category-page-hero">
          <div>
            <p className="eyebrow">Category stream</p>
            <h1>
              {subCategoryCategoryName || getCategoryName(category, 'Category news')}
            </h1>
            <p className="hero-description">
              Choose a sub category tab to load news from
              {' '}
              <code>{`${API_BASE_URL}/api/news/permit/get-news-by-sub-category`}</code>.
            </p>
          </div>

          <Typography
            component={RouterLink}
            to="/"
            className="category-home-link"
          >
            Return to homepage
          </Typography>
        </div>

        <div className="tab-shell">
          {subCategoriesStatus === 'loading' && (
            <div className="detail-state-panel" aria-live="polite">
              <CircularProgress size={28} />
              <Typography variant="h6">Loading sub categories...</Typography>
            </div>
          )}

          {subCategoriesStatus === 'error' && (
            <div className="state-panel" role="alert">
              <h3>Could not load sub categories.</h3>
              <p className="state-detail">{subCategoriesError}</p>
            </div>
          )}

          {subCategoriesStatus === 'success' && subCategories.length === 0 && (
            <div className="state-panel">
              <h3>No sub categories found.</h3>
              <p>This category does not have sub categories yet.</p>
            </div>
          )}

          {subCategoriesStatus === 'success' && subCategories.length > 0 && (
            <>
              <Box className="sub-category-tabs">
                <Tabs
                  value={selectedSubCategoryId || false}
                  onChange={(_, value) =>
                    setSearchParams({ subCategoryId: String(value) })
                  }
                  variant="scrollable"
                  scrollButtons="auto"
                  aria-label="Sub category tabs"
                >
                  {subCategories.map((subCategory, index) => {
                    const subCategoryValue = String(
                      getSubCategoryId(subCategory, index),
                    )

                    return (
                      <Tab
                        key={subCategoryValue}
                        value={subCategoryValue}
                        label={getSubCategoryName(
                          subCategory,
                          `Sub category ${index + 1}`,
                        )}
                      />
                    )
                  })}
                </Tabs>
              </Box>

              <LatestNewsSection
                apiBaseUrl={API_BASE_URL}
                latestNews={subCategoryNews}
                status={subCategoryNewsStatus}
                errorMessage={subCategoryNewsError}
                headingLabel={getSubCategoryName(
                  activeSubCategory,
                  'Sub category',
                )}
                headingTitle="News by sub category"
                emptyTitle="No news available in this sub category yet."
                emptyDescription="The API responded successfully, but it returned no articles for this tab."
              />
            </>
          )}
        </div>
      </section>
    </main>
  )
}
