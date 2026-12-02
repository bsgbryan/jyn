export type Verb =
  'connect' |
  'del'     |
  'head'    |
  'get'     |
  'options' |
  'patch'   |
  'post'    |
  'put'     |
  'query'   |
  'trace'

export type HTTPVerbs =
  'CONNECT' |
  'DELETE'  |
  'HEAD'    |
  'GET'     |
  'OPTIONS' |
  'PATCH'   |
  'POST'    |
  'PUT'     |
  'QUERY'   |
  'TRACE'

export type VerbHandler = Record<HTTPVerbs, CallableFunction>