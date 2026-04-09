import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import TextField from '@mui/material/TextField'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useDispatch, useSelector } from 'react-redux'
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom'
import {
  selectAuthUsername,
  selectIsAuthenticated,
} from '../features/auth/authSelectors'
import {
  selectNewsDetail,
  selectNewsDetailError,
  selectNewsDetailStatus,
} from '../features/news/newsSelectors'
import { fetchNewsDetailRequest } from '../features/news/newsSlice'
import {
  addComment,
  deleteComment,
  editComment,
  countNewsLikes,
  getCommentsByNews,
  isNewsLikedByUser,
  likeNews,
  unlikeNews,
} from '../services/newsApi'
import { API_BASE_URL } from '../services/httpClient'
import {
  getCommentAuthor,
  getCommentId,
  isOwnComment,
  normalizeBooleanPayload,
  normalizeCommentPayload,
  normalizeCountPayload,
  formatNewsDate,
  getNewsContent,
  getNewsImage,
  trimText,
} from '../utils/news'

export default function NewsDetailPage() {
  const { newsId } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const authUsername = useSelector(selectAuthUsername)
  const newsDetail = useSelector(selectNewsDetail)
  const newsDetailStatus = useSelector(selectNewsDetailStatus)
  const newsDetailError = useSelector(selectNewsDetailError)
  const [comments, setComments] = useState([])
  const [commentsStatus, setCommentsStatus] = useState('idle')
  const [commentsError, setCommentsError] = useState('')
  const [likesCount, setLikesCount] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [likeStatus, setLikeStatus] = useState('idle')
  const [interactionError, setInteractionError] = useState('')
  const [commentValue, setCommentValue] = useState('')
  const [commentSubmitStatus, setCommentSubmitStatus] = useState('idle')
  const [activeEditCommentId, setActiveEditCommentId] = useState(null)
  const [editCommentValue, setEditCommentValue] = useState('')
  const [commentActionStatus, setCommentActionStatus] = useState('idle')

  useEffect(() => {
    if (newsId) {
      dispatch(fetchNewsDetailRequest(newsId))
    }
  }, [dispatch, newsId])

  useEffect(() => {
    let isMounted = true

    async function loadCommentsAndLikes() {
      if (!newsId) {
        return
      }

      setCommentsStatus('loading')
      setCommentsError('')

      try {
        const [commentsResponse, likesResponse] = await Promise.all([
          getCommentsByNews(newsId),
          countNewsLikes(newsId),
        ])

        if (!isMounted) {
          return
        }

        setComments(normalizeCommentPayload(commentsResponse.data))
        setLikesCount(normalizeCountPayload(likesResponse.data))
        setCommentsStatus('success')
      } catch (error) {
        if (!isMounted) {
          return
        }

        setComments([])
        setLikesCount(0)
        setCommentsStatus('error')
        setCommentsError(
          error instanceof Error ? error.message : 'Failed to load comments',
        )
      }
    }

    loadCommentsAndLikes()

    return () => {
      isMounted = false
    }
  }, [newsId])

  useEffect(() => {
    let isMounted = true

    async function loadLikeState() {
      if (!newsId || !isAuthenticated || !authUsername) {
        setIsLiked(false)
        return
      }

      try {
        const response = await isNewsLikedByUser({
          newsId,
          username: authUsername,
        })

        if (!isMounted) {
          return
        }

        setIsLiked(normalizeBooleanPayload(response.data))
      } catch {
        if (!isMounted) {
          return
        }

        setIsLiked(false)
      }
    }

    loadLikeState()

    return () => {
      isMounted = false
    }
  }, [authUsername, isAuthenticated, newsId])

  async function refreshCommentsAndLikes() {
    if (!newsId) {
      return
    }

    const [commentsResponse, likesResponse] = await Promise.all([
      getCommentsByNews(newsId),
      countNewsLikes(newsId),
    ])

    setComments(normalizeCommentPayload(commentsResponse.data))
    setLikesCount(normalizeCountPayload(likesResponse.data))
  }

  async function handleToggleLike() {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/news/${newsId}` } } })
      return
    }

    if (!newsId || !authUsername) {
      return
    }

    setLikeStatus('loading')
    setInteractionError('')

    try {
      if (isLiked) {
        await unlikeNews({ newsId, username: authUsername })
      } else {
        await likeNews({ newsId, username: authUsername })
      }

      const likesResponse = await countNewsLikes(newsId)
      setLikesCount(normalizeCountPayload(likesResponse.data))
      setIsLiked((currentValue) => !currentValue)
      setLikeStatus('success')
    } catch (error) {
      setLikeStatus('error')
      setInteractionError(
        error instanceof Error ? error.message : 'Failed to update like',
      )
    }
  }

  async function handleSubmitComment(event) {
    event.preventDefault()

    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/news/${newsId}` } } })
      return
    }

    if (!newsId || !authUsername || !commentValue.trim()) {
      return
    }

    setCommentSubmitStatus('loading')
    setInteractionError('')

    try {
      await addComment({
        newsId,
        username: authUsername,
        content: commentValue.trim(),
      })

      await refreshCommentsAndLikes()
      setCommentValue('')
      setCommentSubmitStatus('success')
    } catch (error) {
      setCommentSubmitStatus('error')
      setInteractionError(
        error instanceof Error ? error.message : 'Failed to add comment',
      )
    }
  }

  function handleStartEditComment(comment) {
    setActiveEditCommentId(getCommentId(comment))
    setEditCommentValue(trimText(comment?.content, ''))
    setInteractionError('')
  }

  function handleCancelEditComment() {
    setActiveEditCommentId(null)
    setEditCommentValue('')
  }

  async function handleSubmitEditComment(commentId) {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/news/${newsId}` } } })
      return
    }

    if (!newsId || !authUsername || !editCommentValue.trim()) {
      return
    }

    setCommentActionStatus('loading')
    setInteractionError('')

    try {
      await editComment({
        commentId,
        newsId,
        username: authUsername,
        content: editCommentValue.trim(),
      })

      await refreshCommentsAndLikes()
      setActiveEditCommentId(null)
      setEditCommentValue('')
      setCommentActionStatus('success')
    } catch (error) {
      setCommentActionStatus('error')
      setInteractionError(
        error instanceof Error ? error.message : 'Failed to edit comment',
      )
    }
  }

  async function handleDeleteComment(commentId) {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/news/${newsId}` } } })
      return
    }

    setCommentActionStatus('loading')
    setInteractionError('')

    try {
      await deleteComment(commentId)
      await refreshCommentsAndLikes()
      if (activeEditCommentId === commentId) {
        setActiveEditCommentId(null)
        setEditCommentValue('')
      }
      setCommentActionStatus('success')
    } catch (error) {
      setCommentActionStatus('error')
      setInteractionError(
        error instanceof Error ? error.message : 'Failed to delete comment',
      )
    }
  }

  return (
    <main className="page-shell">
      <section className="detail-shell">
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Button component={RouterLink} to="/" variant="outlined" className="detail-back-button">
            Back to home
          </Button>
          <Typography variant="body2" className="detail-source">
            {API_BASE_URL}/api/news/get-by-id/{newsId}
          </Typography>
        </Stack>

        {newsDetailStatus === 'loading' && (
          <div className="detail-state-panel" aria-live="polite">
            <CircularProgress size={28} />
            <Typography variant="h6">Loading article...</Typography>
          </div>
        )}

        {newsDetailStatus === 'error' && (
          <div className="detail-state-panel" role="alert">
            <Typography variant="h5">Could not load this article.</Typography>
            <Typography variant="body1">{newsDetailError}</Typography>
          </div>
        )}

        {newsDetailStatus === 'success' && newsDetail && (
          <article className="detail-article">
            <img
              className="detail-image"
              src={getNewsImage(newsDetail)}
              alt={trimText(newsDetail?.title, 'News cover')}
            />

            <div className="detail-copy">
              <div className="detail-meta">
                <span>{formatNewsDate(newsDetail?.createdAt ?? newsDetail?.updatedAt)}</span>
                <span>
                  {trimText(
                    newsDetail?.subCategoryName ?? newsDetail?.categoryName,
                    'News detail',
                  )}
                </span>
              </div>

              <h1 className="detail-title">
                {trimText(newsDetail?.title, 'Untitled article')}
              </h1>

              <p className="detail-description">
                {trimText(
                  newsDetail?.description,
                  'This article does not have a short description.',
                )}
              </p>

              <div className="detail-actions">
                <Stack direction="row" spacing={1.25} alignItems="center" flexWrap="wrap">
                  <Button
                    variant={isLiked ? 'contained' : 'outlined'}
                    onClick={handleToggleLike}
                    disabled={likeStatus === 'loading'}
                    className="detail-action-button"
                  >
                    {likeStatus === 'loading'
                      ? 'Updating...'
                      : isLiked
                        ? `Unlike (${likesCount})`
                        : `Like (${likesCount})`}
                  </Button>
                  <Typography variant="body2" className="detail-action-hint">
                    {isAuthenticated
                      ? 'You can like and comment on this article.'
                      : 'Login is required to like or comment.'}
                  </Typography>
                </Stack>

                {interactionError ? (
                  <Alert severity="error">{interactionError}</Alert>
                ) : null}
              </div>

              <div
                className="jodit-content"
                dangerouslySetInnerHTML={{
                  __html: getNewsContent(newsDetail),
                }}
              />

              <Divider />

              <section className="comment-section">
                <div className="section-heading">
                  <div>
                    <p className="section-label">Discussion</p>
                    <h2>Comments</h2>
                  </div>
                  <span className={`status-badge status-${commentsStatus}`}>
                    {commentsStatus === 'idle' && 'Ready'}
                    {commentsStatus === 'loading' && 'Loading'}
                    {commentsStatus === 'success' && `${comments.length} comments`}
                    {commentsStatus === 'error' && 'Unavailable'}
                  </span>
                </div>

                <Box
                  component="form"
                  onSubmit={handleSubmitComment}
                  className="comment-form"
                >
                  <TextField
                    label={
                      isAuthenticated
                        ? 'Write a comment'
                        : 'Login to write a comment'
                    }
                    multiline
                    minRows={3}
                    fullWidth
                    value={commentValue}
                    onChange={(event) => setCommentValue(event.target.value)}
                    disabled={!isAuthenticated || commentSubmitStatus === 'loading'}
                  />
                  <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={
                        !isAuthenticated ||
                        commentSubmitStatus === 'loading' ||
                        !commentValue.trim()
                      }
                      className="detail-action-button"
                    >
                      {commentSubmitStatus === 'loading'
                        ? 'Sending...'
                        : 'Add comment'}
                    </Button>
                    {!isAuthenticated ? (
                      <Button
                        component={RouterLink}
                        to="/login"
                        state={{ from: { pathname: `/news/${newsId}` } }}
                        variant="outlined"
                        className="detail-action-button"
                      >
                        Login
                      </Button>
                    ) : null}
                  </Stack>
                </Box>

                {commentsStatus === 'error' && (
                  <div className="state-panel" role="alert">
                    <h3>Could not load comments.</h3>
                    <p className="state-detail">{commentsError}</p>
                  </div>
                )}

                {commentsStatus === 'success' && comments.length === 0 && (
                  <div className="state-panel">
                    <h3>No comments yet.</h3>
                    <p>Be the first person to comment on this article.</p>
                  </div>
                )}

                {commentsStatus === 'success' && comments.length > 0 && (
                  <div className="comment-list">
                    {comments.map((comment, index) => (
                      <article className="comment-card" key={getCommentId(comment, index)}>
                        <div className="comment-meta">
                          <strong>{getCommentAuthor(comment)}</strong>
                          <span>
                            {formatNewsDate(
                              comment?.createdAt ?? comment?.updatedAt,
                            )}
                          </span>
                        </div>
                        {activeEditCommentId === getCommentId(comment, index) ? (
                          <div className="comment-edit-form">
                            <TextField
                              multiline
                              minRows={3}
                              fullWidth
                              value={editCommentValue}
                              onChange={(event) =>
                                setEditCommentValue(event.target.value)
                              }
                              disabled={commentActionStatus === 'loading'}
                            />
                            <Stack
                              direction="row"
                              spacing={1}
                              alignItems="center"
                              flexWrap="wrap"
                            >
                              <Button
                                variant="contained"
                                className="detail-action-button"
                                disabled={
                                  commentActionStatus === 'loading' ||
                                  !editCommentValue.trim()
                                }
                                onClick={() =>
                                  handleSubmitEditComment(
                                    getCommentId(comment, index),
                                  )
                                }
                              >
                                {commentActionStatus === 'loading'
                                  ? 'Saving...'
                                  : 'Save'}
                              </Button>
                              <Button
                                variant="outlined"
                                className="detail-action-button"
                                disabled={commentActionStatus === 'loading'}
                                onClick={handleCancelEditComment}
                              >
                                Cancel
                              </Button>
                            </Stack>
                          </div>
                        ) : (
                          <p>
                            {trimText(
                              comment?.content,
                              'This comment has no content.',
                            )}
                          </p>
                        )}

                        {isOwnComment(comment, authUsername) &&
                        activeEditCommentId !== getCommentId(comment, index) ? (
                          <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                            flexWrap="wrap"
                            className="comment-owner-actions"
                          >
                            <Button
                              variant="outlined"
                              className="detail-action-button"
                              onClick={() => handleStartEditComment(comment)}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="outlined"
                              color="error"
                              className="detail-action-button"
                              disabled={commentActionStatus === 'loading'}
                              onClick={() =>
                                handleDeleteComment(getCommentId(comment, index))
                              }
                            >
                              {commentActionStatus === 'loading'
                                ? 'Deleting...'
                                : 'Delete'}
                            </Button>
                          </Stack>
                        ) : null}
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </article>
        )}
      </section>
    </main>
  )
}
