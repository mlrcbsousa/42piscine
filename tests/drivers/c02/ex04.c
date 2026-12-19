#include "../driver.h"

#include <ctype.h>

int	ft_str_is_lowercase(char *str);

static int	want(const char *s)
{
	for (; *s; s++)
		if (!islower((unsigned char)*s))
			return (0);
	return (1);
}

int	main(int argc, char **argv)
{
	INPUTS("abcXYZ", "", "0123", "abc", "ABC", "hello world", "tab\there", "a1");
	for (int i = 0; i < n_in; i++)
	{
		int	got = ft_str_is_lowercase(in[i]);

		show(in[i]);
		printf(" -> %d (%s)\n", got, verdict(got == want(in[i])));
	}
	return (0);
}
