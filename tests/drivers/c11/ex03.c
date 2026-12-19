#include "../driver.h"

static int	has_digit(char *s)
{
	for (; *s; s++)
		if (*s >= '0' && *s <= '9')
			return (1);
	return (0);
}

int	ft_count_if(char **tab, int length, int (*f)(char*));

/* how many arguments have a digit? */
int	main(int argc, char **argv)
{
	INPUTS("abc", "a1", "22", "", "x");
	for (int len = 0; len <= n_in; len++)
		printf("first %d: %d with a digit\n", len, ft_count_if(in, len, has_digit));
	return (0);
}
