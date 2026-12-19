/*
** Shared by the test drivers in tests/drivers/<module>/<exercise>.c.
** A driver is the main() for an exercise that is a function: it calls the
** function with each command-line argument (or a built-in list when there are
** none) and prints what it returned next to what the C library gives, so a
** recorded run shows its own expected values.
*/
#ifndef DRIVER_H
# define DRIVER_H
# include <stdio.h>
# include <stdlib.h>
# include <string.h>
# include <unistd.h>
# include <limits.h>

/* The exercises print with write(2): no stdio buffering, so output stays in order. */
__attribute__((constructor)) static void	unbuffered(void)
{
	setvbuf(stdout, NULL, _IONBF, 0);
}

/* Use argv[1..] or, with no arguments, the given defaults. */
# define INPUTS(...) \
	static char *defaults_[] = {__VA_ARGS__, NULL}; \
	char **in = argc > 1 ? argv + 1 : defaults_; \
	int n_in = argc > 1 ? argc - 1 : (int)(sizeof(defaults_) / sizeof(*defaults_)) - 1; \
	(void)n_in

/* A string as a C literal: "a\tb", with non-printable bytes escaped. */
static inline void	show(const char *s)
{
	if (!s)
	{
		printf("NULL");
		return ;
	}
	putchar('"');
	for (; *s; s++)
	{
		unsigned char	c = (unsigned char)*s;

		if (c == '"' || c == '\\')
			printf("\\%c", c);
		else if (c == '\n')
			printf("\\n");
		else if (c == '\t')
			printf("\\t");
		else if (c < 32 || c > 126)
			printf("\\x%02x", c);
		else
			putchar(c);
	}
	putchar('"');
}

static inline int	sign(int v)
{
	return ((v > 0) - (v < 0));
}

static inline const char	*verdict(int ok)
{
	return (ok ? "ok" : "DIFFERS");
}

/* BSD strlcpy and strlcat, for reference (not in every C library). */
static inline size_t	ref_strlcpy(char *d, const char *s, size_t size)
{
	size_t	len = strlen(s);

	if (size)
	{
		size_t	n = len < size - 1 ? len : size - 1;

		memcpy(d, s, n);
		d[n] = '\0';
	}
	return (len);
}

static inline size_t	ref_strlcat(char *d, const char *s, size_t size)
{
	size_t	dl = strnlen(d, size);

	if (dl == size)
		return (size + strlen(s));
	return (dl + ref_strlcpy(d + dl, s, size - dl));
}
#endif
