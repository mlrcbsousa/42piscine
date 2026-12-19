#include "../driver.h"

#include "ft_list.h"

/* Given with the exercises after the first. */
__attribute__((weak)) t_list	*ft_create_elem(void *data)
{
	t_list	*e = malloc(sizeof(t_list));

	e->data = data;
	e->next = NULL;
	return (e);
}

__attribute__((unused)) static t_list	*from(int n, char **s)
{
	t_list	*head = NULL, **tail = &head;

	for (int i = 0; i < n; i++)
	{
		*tail = ft_create_elem(s[i]);
		tail = &(*tail)->next;
	}
	return (head);
}

__attribute__((unused)) static void	print(const char *label, t_list *l)
{
	printf("%s[", label);
	for (t_list *e = l; e; e = e->next)
		printf(e == l ? "%s" : ", %s", (char *)e->data);
	printf("]\n");
}

__attribute__((unused)) static void	release(t_list *l)
{
	while (l)
	{
		t_list	*n = l->next;

		free(l);
		l = n;
	}
}

void	ft_sorted_list_merge(t_list **begin_list1, t_list *begin_list2, int (*cmp)());

int	main(void)
{
	char	*a[] = {"b", "d", "f"}, *b[] = {"a", "c", "d", "g"};
	t_list	*l1 = from(3, a), *empty = NULL;

	ft_sorted_list_merge(&l1, from(4, b), strcmp);
	print("[b, d, f] + [a, c, d, g] = ", l1);
	ft_sorted_list_merge(&empty, from(2, a), strcmp);
	print("[] + [b, d] = ", empty);
	ft_sorted_list_merge(&empty, NULL, strcmp);
	print("[b, d] + [] = ", empty);
	release(l1);
	release(empty);
	return (0);
}
